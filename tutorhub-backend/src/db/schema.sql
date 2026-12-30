CREATE TABLE IF NOT EXISTS users (
  id         SERIAL PRIMARY KEY,
  username   VARCHAR(20) NOT NULL UNIQUE,
  password   TEXT NOT NULL, -- hash bcrypt, bukan password asli
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS mentors (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  subject       VARCHAR(100) NOT NULL,
  level         VARCHAR(100) NOT NULL,
  rate_per_hour INTEGER NOT NULL CHECK (rate_per_hour > 0),
  rating        NUMERIC(2, 1) NOT NULL CHECK (rating BETWEEN 0 AND 5),
  short_desc    TEXT NOT NULL,
  detail_desc   TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS articles (
  id       SERIAL PRIMARY KEY,
  title    VARCHAR(150) NOT NULL,
  category VARCHAR(50) NOT NULL,
  body     TEXT NOT NULL
);

-- Relasi many-to-many antara users dan mentors
CREATE TABLE IF NOT EXISTS saved_mentors (
  user_id    INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  mentor_id  INTEGER NOT NULL REFERENCES mentors (id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, mentor_id)
);

-- Relasi one-to-many: satu user punya banyak to-do
CREATE TABLE IF NOT EXISTS todos (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  title      VARCHAR(200) NOT NULL,
  done       BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS todos_user_id_idx ON todos (user_id);
