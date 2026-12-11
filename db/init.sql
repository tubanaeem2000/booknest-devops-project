CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price INTEGER NOT NULL,
  color VARCHAR(20) NOT NULL
);

-- Books shown on the BookNest home page (color = book cover color)
INSERT INTO products (name, price, color) VALUES
  ('Clean Code', 2500, '#1f2333'),
  ('The Pragmatic Programmer', 2800, '#2563eb'),
  ('Atomic Habits', 1800, '#ec4899'),
  ('Docker Deep Dive', 2200, '#0ea5e9'),
  ('Learning SQL', 2000, '#f97316'),
  ('Python Crash Course', 2400, '#65a30d');
