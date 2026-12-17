CREATE TABLE IF NOT EXISTS title_tags (
  title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  value TEXT NOT NULL,
  PRIMARY KEY(title_id,kind,value)
);
CREATE INDEX IF NOT EXISTS idx_title_tags_kind_value ON title_tags(kind,value,title_id);
CREATE TABLE IF NOT EXISTS streaming_services (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  homepage TEXT,
  logo_url TEXT,
  sort_order INTEGER DEFAULT 100
);
CREATE TABLE IF NOT EXISTS streaming_offers (
  title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,
  service_id TEXT NOT NULL REFERENCES streaming_services(id) ON DELETE CASCADE,
  country_code TEXT NOT NULL,
  option_type TEXT NOT NULL,
  link TEXT NOT NULL,
  quality TEXT,
  expires_on INTEGER,
  available_since INTEGER,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(title_id,service_id,country_code,option_type,link)
);
CREATE INDEX IF NOT EXISTS idx_streaming_offers_service_country
  ON streaming_offers(service_id,country_code,title_id);
INSERT OR IGNORE INTO streaming_services(id,name,homepage,sort_order) VALUES
('netflix','Netflix','https://www.netflix.com/',1),
('hotstar','JioHotstar','https://www.hotstar.com/in',2),
('crunchyroll','Crunchyroll','https://www.crunchyroll.com/',3),
('prime','Amazon Prime Video','https://www.primevideo.com/',4),
('zee5','ZEE5','https://www.zee5.com/',5),
('sonyliv','SonyLIV','https://www.sonyliv.com/',6),
('apple','Apple TV','https://tv.apple.com/in',7),
('mubi','MUBI','https://mubi.com/',8);

INSERT OR IGNORE INTO streaming_services(id,name,homepage,sort_order) VALUES('curiosity','Curiosity Stream','https://curiositystream.com/',9),('exxen','Exxen','https://www.exxen.com/',10),('kanopy','Kanopy','https://www.kanopy.com/',11),('plex','Plex','https://watch.plex.tv/on-demand',12),('rakutenviki','Rakuten Viki','https://www.viki.com/',13),('svtplay','SVT Play','https://www.svtplay.se/',14);
