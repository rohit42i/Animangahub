CREATE TABLE IF NOT EXISTS title_images (
  id TEXT PRIMARY KEY,
  title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,
  image_kind TEXT NOT NULL CHECK(image_kind IN ('cover','banner')),
  image_url TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_page_url TEXT,
  license_name TEXT,
  license_url TEXT,
  attribution TEXT,
  rights_evidence_url TEXT,
  commercial_use_confirmed INTEGER NOT NULL DEFAULT 0 CHECK(commercial_use_confirmed IN (0,1)),
  permission_status TEXT NOT NULL DEFAULT 'pending' CHECK(permission_status IN ('pending','approved','rejected','revoked')),
  is_primary INTEGER NOT NULL DEFAULT 0 CHECK(is_primary IN (0,1)),
  reviewed_by TEXT,
  reviewed_at TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(title_id,image_kind,image_url)
);
CREATE INDEX IF NOT EXISTS idx_title_images_public ON title_images(title_id,image_kind,permission_status,is_primary);
CREATE INDEX IF NOT EXISTS idx_title_images_review ON title_images(permission_status,created_at DESC);
INSERT OR IGNORE INTO title_images
  (id,title_id,image_kind,image_url,source_name,source_page_url,license_name,permission_status,commercial_use_confirmed,is_primary)
SELECT lower(hex(randomblob(16))),id,'cover',cover_url,'Tenrai API / upstream MyAnimeList',official_url,'Unknown','pending',0,0
FROM titles
WHERE cover_url IS NOT NULL AND trim(cover_url)<>'';
