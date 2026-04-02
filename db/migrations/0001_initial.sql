-- TAR (Travel Approval Request) Database Schema
-- Migrated from Oracle stored procedures to D1 (SQLite)

CREATE TABLE tar_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tar_number TEXT UNIQUE,
  confirmation_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Draft',
  status_description TEXT,
  traveler_fname TEXT NOT NULL,
  traveler_lname TEXT NOT NULL,
  traveler_title TEXT,
  traveler_email TEXT NOT NULL,
  traveler_phone TEXT,
  traveler_reference TEXT,
  preparer_fname TEXT,
  preparer_lname TEXT,
  preparer_email TEXT,
  preparer_phone TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  submitted_at TEXT
);

CREATE TABLE tar_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id INTEGER NOT NULL UNIQUE REFERENCES tar_requests(id) ON DELETE CASCADE,
  travel_type TEXT,
  event_type TEXT,
  destination TEXT,
  event_date TEXT,
  date_from TEXT,
  date_to TEXT,
  purpose TEXT,
  cost REAL,
  benefit TEXT,
  car_rental_justification TEXT
);

CREATE TABLE tar_additional_travelers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id INTEGER NOT NULL REFERENCES tar_requests(id) ON DELETE CASCADE,
  fname TEXT NOT NULL,
  lname TEXT NOT NULL,
  title TEXT,
  email TEXT,
  phone TEXT
);

CREATE TABLE tar_travel_modes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id INTEGER NOT NULL REFERENCES tar_requests(id) ON DELETE CASCADE,
  mode_type TEXT NOT NULL,
  details TEXT
);

CREATE TABLE tar_travel_info (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id INTEGER NOT NULL UNIQUE REFERENCES tar_requests(id) ON DELETE CASCADE,
  departure_date TEXT,
  departure_time TEXT,
  return_date TEXT,
  return_time TEXT,
  daily_return TEXT
);

CREATE TABLE tar_lodging (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id INTEGER NOT NULL UNIQUE REFERENCES tar_requests(id) ON DELETE CASCADE,
  hotel_name TEXT,
  hotel_address TEXT,
  hotel_city TEXT,
  hotel_state TEXT,
  hotel_zip TEXT,
  hotel_phone TEXT,
  check_in_date TEXT,
  check_out_date TEXT,
  nightly_rate REAL,
  num_nights INTEGER
);

CREATE TABLE tar_other_costs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id INTEGER NOT NULL UNIQUE REFERENCES tar_requests(id) ON DELETE CASCADE,
  airfare REAL DEFAULT 0,
  train REAL DEFAULT 0,
  bus REAL DEFAULT 0,
  taxi REAL DEFAULT 0,
  car_rental REAL DEFAULT 0,
  fuel REAL DEFAULT 0,
  tolls REAL DEFAULT 0,
  parking REAL DEFAULT 0,
  lodging_cost REAL DEFAULT 0,
  meals REAL DEFAULT 0,
  registration REAL DEFAULT 0,
  misc REAL DEFAULT 0,
  misc_description TEXT,
  total REAL DEFAULT 0
);

CREATE TABLE tar_fiscal_impact (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id INTEGER NOT NULL UNIQUE REFERENCES tar_requests(id) ON DELETE CASCADE,
  funding_source TEXT,
  budget_code TEXT,
  coib_code TEXT,
  fiscal_year TEXT,
  amount REAL,
  notes TEXT
);

CREATE TABLE tar_documents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  request_id INTEGER NOT NULL REFERENCES tar_requests(id) ON DELETE CASCADE,
  doc_name TEXT NOT NULL,
  doc_type TEXT,
  r2_key TEXT,
  uploaded_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE sessions (
  id TEXT PRIMARY KEY,
  user_type TEXT NOT NULL,
  user_id INTEGER NOT NULL,
  role TEXT,
  data TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at TEXT NOT NULL
);

CREATE INDEX idx_requests_lname ON tar_requests(traveler_lname);
CREATE INDEX idx_requests_status ON tar_requests(status);
CREATE INDEX idx_requests_confirmation ON tar_requests(confirmation_id);
CREATE INDEX idx_requests_tar_number ON tar_requests(tar_number);
CREATE INDEX idx_sessions_expires ON sessions(expires_at);
