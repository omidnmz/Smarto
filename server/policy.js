import { q } from './db.js';
import { AccessError } from './access.js';

// Rules about what each role may do with a workspace's records, beyond which collections it may
// open (ROLE_ONLY in access.js). The screens already follow these rules; the server enforces them
// so that the API cannot be used to step around a screen.

// Roles that run the business day to day. Only they delete records that carry money; others record
// a cancellation instead (an order's status «لغو», an appointment's «لغو»).
const MANAGERS = ['owner', 'gm', 'manager'];
const MONEY = new Set([
  'sales', 'orders', 'payments', 'sorders', 'forders', 'rsales', 'gsales', 'ledger', 'checks', 'cdeals', 'deals',
  'plans', 'dues', 'costs', 'purchases', 'salaries', 'jobs', 'appointments', 'products', 'menu', 'inventory',
  'parts', 'services', 'cars', 'listings', 'units', 'members', 'closings',
]);
const DELETERS = {
  dues: ['owner', 'gm', 'accountant'],
  costs: ['owner', 'gm', 'manager', 'accountant'],
  salaries: ['owner', 'gm'],
};

// Staff who work only on their own records: { [type]: { [role]: { [collection]: field } } }.
// The field holds the team entry id of the person the record belongs to.
const OWN_ROWS = {
  salon: { staff: { appointments: 'staff' } },
  clinic: { staff: { appointments: 'staff' } },
  dental: { staff: { appointments: 'staff', plans: 'dentist' } },
  repair: { tech: { jobs: 'tech' } },
  realestate: { agent: { clients: 'agent', visits: 'agent', deals: 'agent' } },
};

// Fields a role may not see or change: { [type]: { [role]: { [collection]: [fields] } } }.
const HIDDEN = {
  cars: {
    seller: { cars: ['buyPrice', 'expenses', 'partners'], cdeals: ['profit'] },
  },
};

const ownField = (a, col) => (a.owner ? null : OWN_ROWS[a.ws?.type]?.[a.role]?.[col] || null);
const hiddenFields = (a, col) => (a.owner ? [] : HIDDEN[a.ws?.type]?.[a.role]?.[col] || []);
const deny = () => { throw new AccessError(403, 'permission_denied'); };

// Car partners see only the cars they hold a share in, and the sales of those cars.
async function partnerCars(a, wsId) {
  const r = await q(
    `select id from docs where parent=$1 and data->'partners' @> $2::jsonb`,
    [`workspaces/${wsId}/cars`, JSON.stringify([{ id: a.personId }])],
  );
  return new Set(r.rows.map((x) => x.id));
}

function rowVisible(a, col, data, cars) {
  const f = ownField(a, col);
  if (f && data[f] !== a.personId) return false;
  if (cars && col === 'cars') return cars.has(data.__id);
  if (cars && col === 'cdeals') return cars.has(data.car);
  return true;
}

// Filters a collection listing for the reader.
export async function filterRows(a, p, rows) {
  if (a.owner || !p.col) return rows;
  const cars = a.ws?.type === 'cars' && a.role === 'partner' && (p.col === 'cars' || p.col === 'cdeals')
    ? await partnerCars(a, p.wsId) : null;
  const hide = hiddenFields(a, p.col);
  const out = [];
  for (const x of rows) {
    if (!rowVisible(a, p.col, { ...x.data, __id: x.id }, cars)) continue;
    if (!hide.length) { out.push(x); continue; }
    const data = { ...x.data };
    hide.forEach((k) => delete data[k]);
    out.push({ id: x.id, data });
  }
  return out;
}

// Checks a write to one record. `old` is the stored record (null when adding) and `data` what the
// client sent. Returns the data to store.
export async function checkRecord(a, p, op, old, data) {
  if (a.owner || !p.col) return data;
  const id = p.segs[3];
  if (old) {
    let cars = null;
    if (a.ws?.type === 'cars' && a.role === 'partner' && (p.col === 'cars' || p.col === 'cdeals')) cars = await partnerCars(a, p.wsId);
    if (!rowVisible(a, p.col, { ...old, __id: id }, cars)) deny();
  }
  if (op === 'delete') {
    if (MONEY.has(p.col) && !(DELETERS[p.col] || MANAGERS).includes(a.role)) deny();
    if (p.col === 'tasks' && !MANAGERS.includes(a.role) && old && old.from !== a.personId) deny();
    return data;
  }
  data = { ...data };
  // A record kept for one person stays with that person.
  const f = ownField(a, p.col);
  if (f && f in data && data[f] !== a.personId) {
    if (old) delete data[f];
    else data[f] = a.personId;
  }
  // Hidden fields cannot be written either; a full replace keeps the stored values.
  for (const k of hiddenFields(a, p.col)) {
    delete data[k];
    if (op === 'set' && old && k in old) data[k] = old[k];
  }
  // Only the owner or GM confirms that a branch's payment arrived.
  if (p.col === 'payments' && !['owner', 'gm'].includes(a.role)) {
    if (op === 'add') data.confirmed = false;
    else if (op === 'set') data.confirmed = !!old?.confirmed;
    else delete data.confirmed;
  }
  // A seller's car sale gets its profit from the car's stored costs, which the seller cannot see.
  if (a.ws?.type === 'cars' && p.col === 'cdeals' && hiddenFields(a, 'cdeals').includes('profit') && (op === 'add' || 'price' in data || 'commission' in data)) {
    const carId = data.car || old?.car;
    const car = carId ? (await q('select data from docs where path=$1', [`workspaces/${p.wsId}/cars/${carId}`])).rows[0]?.data : null;
    if (car) {
      const exp = (car.expenses || []).reduce((s, x) => s + (Number(x.amount) || 0), 0);
      const price = Number(data.price ?? old?.price) || Number(car.price) || 0;
      const com = Number(data.commission ?? old?.commission) || 0;
      data.profit = car.own === 'امانی' ? com - exp : price - ((Number(car.buyPrice) || 0) + exp) + com;
    }
  }
  return data;
}
