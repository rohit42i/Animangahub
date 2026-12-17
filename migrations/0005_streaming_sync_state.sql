CREATE TABLE IF NOT EXISTS streaming_sync_state (country_code TEXT PRIMARY KEY,next_offset INTEGER NOT NULL DEFAULT 0,last_synced_at TEXT);
