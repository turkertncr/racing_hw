
create table users(
    id            bigint primary key generated always as identity,
    email         text        not null check ( char_length(email) < 255 ) unique,
    password_hash text        not null,
    role          varchar check ( role in ('user', 'admin') ),
    created_at    timestamptz NOT NULL DEFAULT now()
);

create table items(
    id          bigint primary key generated always as identity,
    user_id     bigint not null references users (id) on delete cascade,
    title       text,
    description text,
    completed   bool not null default false,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz
);

create table logs (
    id      bigint primary key generated always as identity,
    user_id bigint not null references users (id) on delete cascade,
    item_id bigint references items (id) on delete set null,
    action  varchar(50) check ( action in ('create', 'update', 'delete')) ,
    created_at timestamptz NOT NULL DEFAULT now(),
    details jsonb
);