CREATE DATABASE IF NOT EXISTS rock_events_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE rock_events_db;

CREATE TABLE bands (
  band_id      VARCHAR(10)  NOT NULL,
  name         VARCHAR(100) NOT NULL,
  founded_year INT          NOT NULL,
  PRIMARY KEY (band_id)
);

CREATE TABLE venues (
  venue_id INT          NOT NULL AUTO_INCREMENT,
  name     VARCHAR(150) NOT NULL,
  city     VARCHAR(100) NOT NULL,
  PRIMARY KEY (venue_id)
);

CREATE TABLE events (
  event_id  VARCHAR(10)  NOT NULL,
  name      VARCHAR(150) NOT NULL,
  date      DATE         NOT NULL,
  venue_id  INT          NOT NULL,
  PRIMARY KEY (event_id),
  CONSTRAINT fk_events_venue FOREIGN KEY (venue_id) REFERENCES venues (venue_id)
);

CREATE TABLE event_bands (
  event_id VARCHAR(10) NOT NULL,
  band_id  VARCHAR(10) NOT NULL,
  PRIMARY KEY (event_id, band_id),
  CONSTRAINT fk_eb_event FOREIGN KEY (event_id) REFERENCES events (event_id),
  CONSTRAINT fk_eb_band  FOREIGN KEY (band_id)  REFERENCES bands (band_id)
);

CREATE TABLE persons (
  person_id  VARCHAR(10)  NOT NULL,
  full_name  VARCHAR(150) NOT NULL,
  id_number  VARCHAR(20)  NOT NULL,
  age        INT          DEFAULT NULL,
  age_status VARCHAR(20)  NOT NULL DEFAULT 'unknown',
  PRIMARY KEY (person_id)
);

CREATE TABLE attendances (
  attendance_id VARCHAR(10) NOT NULL,
  person_id     VARCHAR(10) NOT NULL,
  event_id      VARCHAR(10) NOT NULL,
  PRIMARY KEY (attendance_id),
  CONSTRAINT fk_att_person FOREIGN KEY (person_id) REFERENCES persons (person_id),
  CONSTRAINT fk_att_event  FOREIGN KEY (event_id)  REFERENCES events (event_id)
);
