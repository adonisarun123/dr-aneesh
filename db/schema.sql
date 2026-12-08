-- Appointment / contact requests submitted from the website.
-- Kept deliberately small: patient management comes later and will likely
-- link to this table (e.g. a patient_id column) rather than replace it.
CREATE TABLE IF NOT EXISTS appointment_requests (
  id            BIGSERIAL PRIMARY KEY,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  full_name     TEXT        NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 120),
  phone         TEXT        NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 20),
  email         TEXT                 CHECK (email IS NULL OR char_length(email) <= 200),
  preferred_date DATE,
  location_id   TEXT,
  service_slug  TEXT,
  message       TEXT                 CHECK (message IS NULL OR char_length(message) <= 2000),
  consent       BOOLEAN     NOT NULL,
  status        TEXT        NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'booked', 'closed', 'spam')),
  source_path   TEXT,
  user_agent    TEXT
);

CREATE INDEX IF NOT EXISTS appointment_requests_created_at_idx ON appointment_requests (created_at DESC);
CREATE INDEX IF NOT EXISTS appointment_requests_status_idx ON appointment_requests (status);
