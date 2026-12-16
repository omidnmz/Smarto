-- Customer-club SMS waiting to go out to Kavenegar, with retries (server/smsqueue.js).
create table if not exists sms_queue (
  id bigserial primary key,
  log_path text not null,
  receptors jsonb not null,
  message text not null,
  tries int not null default 0,
  next_at bigint not null,
  status text not null default 'queued',
  error text,
  created_at bigint not null
);
create index if not exists sms_queue_due on sms_queue(next_at) where status='queued';
