SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS gestiune_alimente
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE gestiune_alimente;

DROP TABLE IF EXISTS alimente;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE alimente (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  depozitare ENUM('Frigider', 'congelator', 'camara') NOT NULL DEFAULT 'Frigider',
  necesitaAprovizionare BOOLEAN NOT NULL DEFAULT FALSE,
  imagine VARCHAR(500) NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_alimente_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_alimente_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_alimente_user (user_id)
);

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@restaurant.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Demo', 'bogdan@restaurant.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

INSERT INTO categorii (id, nume) VALUES
  (1, 'Lactate'),
  (2, 'Legume și fructe'),
  (3, 'Conserve și paste'),
  (4, 'Carne și pește');

-- Alimente diferite pentru fiecare utilizator, ca separarea datelor să se vadă
INSERT INTO alimente (user_id, categorie_id, titlu, depozitare, necesitaAprovizionare, imagine) VALUES
  (1, 1, 'Lapte 3.5%', 'Frigider', FALSE, ''),
  (1, 2, 'Roșii cherry', 'Frigider', TRUE, ''),
  (1, 3, 'Paste integrale', 'camara', FALSE, ''),
  (2, NULL, 'Mazăre congelată', 'congelator', TRUE, ''),
  (2, 4, 'Piept de pui', 'Frigider', FALSE, '');