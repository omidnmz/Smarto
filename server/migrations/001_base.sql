-- The schema as it was when numbered migrations started. Every statement is safe to run on a
-- database that already has it (if not exists / or replace), so existing databases take this
-- step without change and new ones get everything.
create table if not exists users (
  id text primary key,
  phone text unique not null,
  created_at bigint not null
);
create table if not exists otps (
  phone text primary key,
  code_hash text not null,
  expires_at bigint not null,
  attempts int not null default 0,
  sent_at bigint not null
);
create table if not exists sessions (
  token_hash text primary key,
  user_id text not null references users(id) on delete cascade,
  expires_at bigint not null
);
create table if not exists docs (
  path text primary key,
  parent text not null,
  id text not null,
  data jsonb not null,
  updated_at bigint not null
);
alter table users add column if not exists blocked boolean not null default false;
alter table users add column if not exists last_login bigint;
alter table users add column if not exists password_hash text;
alter table users add column if not exists failed_logins int not null default 0;
alter table users add column if not exists locked_until bigint not null default 0;
-- When the free month of the account's first own panel ends; a panel made again after deleting
-- every own panel continues that free month instead of starting a new one.
alter table users add column if not exists trial_until bigint;
-- Whether the account proved it owns its phone (by a login code). Accounts made before this
-- column existed count as proven only if they never had a password, since those came from a code.
alter table users add column if not exists phone_verified boolean;
update users set phone_verified = (password_hash is null) where phone_verified is null;
-- One-time invite codes: 'signup' codes from the platform admin let a new account be made;
-- 'staff' codes from a business owner link one team member's account to that business.
create table if not exists invites (
  id text primary key,
  code_hash text unique not null,
  kind text not null,
  ws_id text,
  person_id text,
  note text not null default '',
  created_by text not null,
  created_at bigint not null,
  expires_at bigint not null,
  used_by text,
  used_at bigint
);
-- 'shared' codes are given to many people: they count uses, up to an optional cap.
alter table invites add column if not exists max_uses int;
alter table invites add column if not exists uses int not null default 0;
-- The invite code an account signed up with, so the admin sees who came in on which code.
alter table users add column if not exists invite_id text;
-- Every change to a business's records: who, when, and the record before and after.
-- A deleted record lives on here and can be brought back.
create table if not exists history (
  id bigserial primary key,
  ws_id text not null,
  col text not null,
  doc_id text not null,
  op text not null,
  by_uid text,
  by_phone text,
  at bigint not null,
  before jsonb,
  after jsonb,
  restored_at bigint
);
create index if not exists history_ws_idx on history(ws_id, id desc);
-- Two-step login for the platform admin: a code from an authenticator app.
alter table users add column if not exists totp_secret text;
alter table users add column if not exists totp_pending text;
alter table sessions add column if not exists admin_ok_until bigint not null default 0;
-- What the platform admin did, and to whom.
create table if not exists admin_log (
  id bigserial primary key,
  at bigint not null,
  uid text not null,
  action text not null,
  target text not null default '',
  detail jsonb
);
create index if not exists docs_parent_idx on docs(parent);
create index if not exists docs_people_uid_idx on docs((data->>'uid')) where parent like 'workspaces/%/people';
create index if not exists docs_people_phone_idx on docs((data->>'phone')) where parent like 'workspaces/%/people';
create unique index if not exists docs_page_slug_idx on docs((data->'page'->>'slug')) where parent='workspaces' and data->'page'->>'slug' is not null;
-- Every deleted doc leaves a tombstone for a while, so open pages that only fetch what changed
-- since their last look also learn what was deleted (by anyone, including sample reloads).
create table if not exists tombstones (
  parent text not null,
  id text not null,
  at bigint not null
);
create index if not exists tombstones_parent_at_idx on tombstones(parent, at);
create index if not exists docs_parent_updated_idx on docs(parent, updated_at);
create or replace function docs_tombstone() returns trigger language plpgsql as $$
begin
  insert into tombstones(parent, id, at) values (old.parent, old.id, (extract(epoch from clock_timestamp()) * 1000)::bigint);
  return old;
end $$;
drop trigger if exists docs_tombstone_trg on docs;
create trigger docs_tombstone_trg after delete on docs for each row execute function docs_tombstone();
create unique index if not exists docs_page_domain_idx on docs((data->'page'->>'domain')) where parent='workspaces' and data->'page'->>'domain' is not null;
-- Pilot usage numbers (server/metrics.js).
create table if not exists events (
  id bigserial primary key,
  at bigint not null,
  name text not null,
  uid text,
  ws_id text,
  props jsonb,
  key text unique
);
create index if not exists events_name_at_idx on events(name, at);
create table if not exists activity (
  ws_id text not null,
  day int not null,
  uid text not null,
  writes int not null default 0,
  primary key (ws_id, day, uid)
);
create index if not exists activity_day_idx on activity(day);
-- Running numbers handed out by the server (server/sales.js).
create table if not exists counters (ws_id text not null, name text not null, n bigint not null, primary key (ws_id, name));
