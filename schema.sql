CREATE DATABASE IF NOT EXISTS testdb;
USE testdb;

DROP TABLE IF EXISTS users;
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50),
  email VARCHAR(100)
);

INSERT INTO users (username, email)
VALUES
  ('admin', 'admin@example.com'),
  ('john', 'john@example.com'),
  ('jane', 'jane@example.com');

