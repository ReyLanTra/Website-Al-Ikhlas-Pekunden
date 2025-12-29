CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('admin','jamaah') NOT NULL,
  admin_level ENUM('high','main') NULL,
  google_id VARCHAR(255),
  status ENUM('active','banned') DEFAULT 'active',
  warning_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE login_audit (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  role VARCHAR(20),
  ip VARCHAR(45),
  geo JSON,
  device_json JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE admin (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  username VARCHAR(50) UNIQUE,
  bio TEXT,
  avatar VARCHAR(255),
  nama VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  google_id VARCHAR(255),
  role ENUM('high','main') DEFAULT 'main',
  status ENUM('aktif','nonaktif') DEFAULT 'aktif',
  verified TINYINT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE jamaah (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email_verified TINYINT DEFAULT 0,
  verify_token VARCHAR(255),
  nama VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  google_id VARCHAR(255),
  status ENUM('aktif','banned') DEFAULT 'aktif',
  warning INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE warnings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  reason TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE admin_activity_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  admin_id INT,
  admin_email VARCHAR(100),
  role ENUM('high_admin','main_admin'),
  action VARCHAR(255),
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE admin_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  admin_id INT,
  admin_email VARCHAR(100),
  role ENUM('high_admin','main_admin'),
  token TEXT,
  ip_address VARCHAR(45),
  last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE theme_settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  variable_name VARCHAR(50),
  value VARCHAR(50)
);

CREATE TABLE pengumuman (
  id INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(200),
  isi TEXT,
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE pengumuman_likes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pengumuman_id INT,
  user_id INT,
  user_role ENUM('admin','jamaah'),
  UNIQUE(pengumuman_id,user_id,user_role)
);

CREATE TABLE pengumuman_comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pengumuman_id INT,
  user_id INT,
  user_role ENUM('admin','jamaah'),
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE custom_notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150),
  message TEXT,
  target ENUM('all','jamaah','admin') DEFAULT 'all',
  created_by INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE galeri (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kategori ENUM('eksterior','interior'),
  image_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ramadhan_settings (
  id INT PRIMARY KEY DEFAULT 1,
  is_active BOOLEAN DEFAULT 0,
  imsak TIME,
  tarawih TIME
);

INSERT INTO ramadhan_settings (id) VALUES (1);

CREATE TABLE push_subscriptions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  jamaah_id INT,
  subscription TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  key_name VARCHAR(100),
  value TEXT
);

CREATE TABLE jadwal_sholat (
  tanggal DATE PRIMARY KEY,
  subuh TIME,
  dzuhur TIME,
  ashar TIME,
  maghrib TIME,
  isya TIME
);

CREATE TABLE reset_password_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  email VARCHAR(100),
  action ENUM('REQUEST', 'SUCCESS'),
  ip_address VARCHAR(50),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE recaptcha_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  email VARCHAR(100),
  role ENUM('jamaah','admin','high_admin','main_admin'),
  action VARCHAR(50),
  score FLOAT,
  ip_address VARCHAR(50),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE backup_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  file_name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE chats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sender_id INT,
  sender_role ENUM('jamaah','admin'),
  receiver_id INT,
  receiver_role ENUM('jamaah','admin'),
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE website_settings (
  id INT PRIMARY KEY DEFAULT 1,

  -- Theme
  primary_color VARCHAR(20),
  accent_color VARCHAR(20),
  background_color VARCHAR(20),

  -- Ayat
  ayat_text TEXT,
  ayat_source VARCHAR(100),

  -- Audio
  audio_url TEXT,
  audio_enabled BOOLEAN DEFAULT 1,

  -- Jam
  show_wib BOOLEAN DEFAULT 1,
  show_wita BOOLEAN DEFAULT 1,
  show_wit BOOLEAN DEFAULT 1,

  -- Maps
  maps_url TEXT,
  review_url TEXT,

  -- Logo
  logo_url TEXT,

  -- Sosmed (14)
  discord TEXT,
  instagram TEXT,
  tiktok TEXT,
  telegram TEXT,
  youtube TEXT,
  twitter TEXT,
  facebook TEXT,
  pinterest TEXT,
  linkedin TEXT,
  github TEXT,
  twitch TEXT,
  threads TEXT,
  whatsapp1 TEXT,
  whatsapp2 TEXT
);

INSERT INTO website_settings (id) VALUES (1);

ALTER TABLE theme_settings ADD UNIQUE(variable_name);