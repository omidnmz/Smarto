-- Phones that asked for no more advertising SMS (by replying «لغو۱۱» to the sending line, or set
-- by the platform admin). Customer-club promo sends skip them; service messages still go.
create table if not exists sms_optout (
  phone text primary key,
  at bigint not null,
  source text not null default ''
);
-- Lets the retention job find old history quickly.
create index if not exists history_at_idx on history(at);
