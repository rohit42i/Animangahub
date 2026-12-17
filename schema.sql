CREATE TABLE IF NOT EXISTS titles (id TEXT PRIMARY KEY, source TEXT NOT NULL, source_id TEXT NOT NULL, title TEXT NOT NULL, title_native TEXT, synopsis TEXT, format TEXT NOT NULL CHECK(format IN ('ANIME','MANGA','MANHWA','MANHUA','NOVEL','COMIC')), status TEXT, season TEXT, season_year INTEGER, episodes INTEGER, chapters INTEGER, score REAL, popularity INTEGER, cover_url TEXT, banner_url TEXT, official_url TEXT, age_rating TEXT, updated_source_at TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP, updated_at TEXT DEFAULT CURRENT_TIMESTAMP, UNIQUE(source,source_id));
CREATE TABLE IF NOT EXISTS genres (id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS title_genres (title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,genre_id INTEGER NOT NULL REFERENCES genres(id) ON DELETE CASCADE,PRIMARY KEY(title_id,genre_id));
CREATE TABLE IF NOT EXISTS profiles (user_id TEXT PRIMARY KEY,username TEXT UNIQUE,display_name TEXT,avatar_url TEXT,bio TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS reviews (id TEXT PRIMARY KEY,title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,user_id TEXT NOT NULL,rating REAL NOT NULL CHECK(rating BETWEEN 0 AND 10),body TEXT,spoiler INTEGER DEFAULT 0,status TEXT DEFAULT 'published',created_at TEXT DEFAULT CURRENT_TIMESTAMP,updated_at TEXT DEFAULT CURRENT_TIMESTAMP,UNIQUE(title_id,user_id));
CREATE TABLE IF NOT EXISTS comments (id TEXT PRIMARY KEY,title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,user_id TEXT NOT NULL,parent_id TEXT REFERENCES comments(id) ON DELETE CASCADE,body TEXT NOT NULL,spoiler INTEGER DEFAULT 0,status TEXT DEFAULT 'published',created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS collections (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,name TEXT NOT NULL,visibility TEXT DEFAULT 'private',created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS collection_items (collection_id TEXT NOT NULL REFERENCES collections(id) ON DELETE CASCADE,title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,position INTEGER DEFAULT 0,PRIMARY KEY(collection_id,title_id));
CREATE TABLE IF NOT EXISTS user_progress (user_id TEXT NOT NULL,title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,progress INTEGER DEFAULT 0,state TEXT DEFAULT 'watching',updated_at TEXT DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,title_id));
CREATE TABLE IF NOT EXISTS reports (id TEXT PRIMARY KEY,reporter_id TEXT NOT NULL,target_type TEXT NOT NULL,target_id TEXT NOT NULL,reason TEXT NOT NULL,status TEXT DEFAULT 'open',created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS sync_runs (id INTEGER PRIMARY KEY AUTOINCREMENT,source TEXT NOT NULL,status TEXT NOT NULL,items_seen INTEGER DEFAULT 0,items_changed INTEGER DEFAULT 0,error TEXT,started_at TEXT DEFAULT CURRENT_TIMESTAMP,finished_at TEXT);
CREATE INDEX IF NOT EXISTS idx_titles_format_popularity ON titles(format,popularity DESC);
CREATE INDEX IF NOT EXISTS idx_titles_year ON titles(season_year DESC);
CREATE INDEX IF NOT EXISTS idx_reviews_title ON reviews(title_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_comments_title ON comments(title_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_progress_user ON user_progress(user_id,updated_at DESC);

CREATE TABLE IF NOT EXISTS favorites (user_id TEXT NOT NULL,title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,created_at TEXT DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(user_id,title_id));
CREATE TABLE IF NOT EXISTS account_deletion_requests (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',created_at TEXT DEFAULT CURRENT_TIMESTAMP,updated_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS user_actions (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id TEXT NOT NULL,action TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS admin_audit (id TEXT PRIMARY KEY,admin_user_id TEXT NOT NULL,action TEXT NOT NULL,target_type TEXT,target_id TEXT,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites(user_id,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_deletion_requests_status ON account_deletion_requests(status,created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_actions_rate ON user_actions(user_id,action,created_at);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status,created_at DESC);
CREATE TABLE IF NOT EXISTS support_requests (id TEXT PRIMARY KEY,name TEXT NOT NULL,email TEXT NOT NULL,topic TEXT NOT NULL,message TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',created_at TEXT DEFAULT CURRENT_TIMESTAMP,updated_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_support_requests_status ON support_requests(status,created_at DESC);

CREATE TABLE IF NOT EXISTS title_tags (title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE, kind TEXT NOT NULL, value TEXT NOT NULL, PRIMARY KEY(title_id,kind,value));
CREATE INDEX IF NOT EXISTS idx_title_tags_kind_value ON title_tags(kind,value,title_id);
CREATE TABLE IF NOT EXISTS streaming_services (id TEXT PRIMARY KEY,name TEXT NOT NULL,homepage TEXT,logo_url TEXT,sort_order INTEGER DEFAULT 100);
CREATE TABLE IF NOT EXISTS streaming_offers (title_id TEXT NOT NULL REFERENCES titles(id) ON DELETE CASCADE,service_id TEXT NOT NULL REFERENCES streaming_services(id) ON DELETE CASCADE,country_code TEXT NOT NULL,option_type TEXT NOT NULL,link TEXT NOT NULL,quality TEXT,expires_on INTEGER,available_since INTEGER,updated_at TEXT DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(title_id,service_id,country_code,option_type,link));
CREATE INDEX IF NOT EXISTS idx_streaming_offers_service_country ON streaming_offers(service_id,country_code,title_id);
INSERT OR IGNORE INTO streaming_services(id,name,homepage,sort_order) VALUES('netflix','Netflix','https://www.netflix.com/',1),('hotstar','JioHotstar','https://www.hotstar.com/in',2),('crunchyroll','Crunchyroll','https://www.crunchyroll.com/',3),('prime','Amazon Prime Video','https://www.primevideo.com/',4),('zee5','ZEE5','https://www.zee5.com/',5),('sonyliv','SonyLIV','https://www.sonyliv.com/',6),('apple','Apple TV','https://tv.apple.com/in',7),('mubi','MUBI','https://mubi.com/',8);

CREATE TABLE IF NOT EXISTS discovery_categories (kind TEXT NOT NULL,value TEXT NOT NULL,sort_order INTEGER DEFAULT 100,PRIMARY KEY(kind,value));
INSERT OR IGNORE INTO genres(name) VALUES('Action'),('Adventure'),('Comedy'),('Drama'),('Fantasy'),('Horror'),('Mystery'),('Romance'),('Science Fiction'),('Slice of Life'),('Sports'),('Supernatural'),('Thriller'),('Psychological'),('Suspense'),('Mecha'),('Music'),('Historical'),('Martial Arts'),('School'),('Military'),('Space'),('Demons'),('Magic'),('Survival'),('Vampire'),('Detective'),('Crime'),('Family'),('Award Winning'),('Avant Garde'),('Ecchi'),('Harem'),('Isekai'),('Reincarnation'),('Gourmet'),('Mythology');
INSERT OR IGNORE INTO discovery_categories(kind,value,sort_order) VALUES('theme','Isekai',1),('theme','Reincarnation',2),('theme','Time Travel',3),('theme','Survival',4),('theme','Martial Arts',5),('theme','School Life',6),('theme','Workplace',7),('theme','Found Family',8),('theme','Coming of Age',9),('theme','Super Power',10),('theme','Military',11),('theme','Mythology',12),('theme','Historical',13),('theme','Detective',14),('theme','Organized Crime',15),('theme','Vampire',16),('theme','Zombies',17),('theme','Space',18),('theme','Sports',19),('theme','Cooking',20),('theme','Music',21),('theme','Romantic Subtext',22),('theme','Post Apocalyptic',23),('theme','Reverse Harem',24),('theme','Harem',25),('demographic','Shounen',1),('demographic','Shoujo',2),('demographic','Seinen',3),('demographic','Josei',4),('demographic','Kids',5),('origin','Japan',1),('origin','South Korea',2),('origin','China',3),('season','Winter',1),('season','Spring',2),('season','Summer',3),('season','Fall',4),('status','Currently Airing',1),('status','Finished Airing',2),('status','Not yet aired',3),('status','Publishing',4),('status','Finished',5),('status','On Hiatus',6),('status','Discontinued',7),('age_rating','G - All Ages',1),('age_rating','PG - Children',2),('age_rating','PG-13 - Teens 13 or older',3),('age_rating','R - 17+ (violence & profanity)',4),('age_rating','R+ - Mild Nudity',5);

CREATE TABLE IF NOT EXISTS streaming_sync_state (country_code TEXT PRIMARY KEY,next_offset INTEGER NOT NULL DEFAULT 0,last_synced_at TEXT);

INSERT OR IGNORE INTO discovery_categories(kind,value,sort_order) VALUES ('theme',"Adult Cast",30),('theme',"Anthropomorphic",31),('theme',"CGDCT",32),('theme',"Childcare",33),('theme',"Combat Sports",34),('theme',"Crossdressing",35),('theme',"Delinquents",36),('theme',"Detective",37),('theme',"Educational",38),('theme',"Gag Humor",39),('theme',"Gourmet",40),('theme',"High Stakes Game",41),('theme',"Historical",42),('theme',"Idols (Female)",43),('theme',"Idols (Male)",44),('theme',"Iyashikei",45),('theme',"Love Polygon",46),('theme',"Mahou Shoujo",47),('theme',"Martial Arts",48),('theme',"Medical",49),('theme',"Memoir",50),('theme',"Military",51),('theme',"Music",52),('theme',"Mythology",53),('theme',"Organized Crime",54),('theme',"Otaku Culture",55),('theme',"Parody",56),('theme',"Performing Arts",57),('theme',"Pets",58),('theme',"Psychological",59),('theme',"Racing",60),('theme',"Reincarnation",61),('theme',"Reverse Harem",62),('theme',"Samurai",63),('theme',"School",64),('theme',"Showbiz",65),('theme',"Space",66),('theme',"Strategy Game",67),('theme',"Super Power",68),('theme',"Survival",69),('theme',"Team Sports",70),('theme',"Time Travel",71),('theme',"Video Game",72),('theme',"Visual Arts",73),('theme',"Workplace",74);

INSERT OR IGNORE INTO streaming_services(id,name,homepage,sort_order) VALUES('curiosity','Curiosity Stream','https://curiositystream.com/',9),('exxen','Exxen','https://www.exxen.com/',10),('kanopy','Kanopy','https://www.kanopy.com/',11),('plex','Plex','https://watch.plex.tv/on-demand',12),('rakutenviki','Rakuten Viki','https://www.viki.com/',13),('svtplay','SVT Play','https://www.svtplay.se/',14);

INSERT OR IGNORE INTO genres(name) VALUES('Sci-Fi'),('Boys Love'),('Girls Love');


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
