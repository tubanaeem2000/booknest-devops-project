CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  author VARCHAR(100) NOT NULL,
  genre VARCHAR(50) NOT NULL,
  price INTEGER NOT NULL,
  color VARCHAR(20) NOT NULL,
  accent VARCHAR(20) NOT NULL,
  rating NUMERIC(2,1) NOT NULL
);

-- Books shown on the BookNest home page (color + accent = cover gradient)
INSERT INTO products (name, author, genre, price, color, accent, rating) VALUES
  ('Clean Code', 'Robert C. Martin', 'Programming', 2500, '#0f2027', '#2c5364', 4.8),
  ('The Pragmatic Programmer', 'Hunt & Thomas', 'Programming', 2800, '#3a1c71', '#d76d77', 4.9),
  ('Atomic Habits', 'James Clear', 'Self Growth', 1800, '#f7971e', '#ffd200', 4.9),
  ('Docker Deep Dive', 'Nigel Poulton', 'DevOps', 2200, '#0052d4', '#65c7f7', 4.7),
  ('Learning SQL', 'Alan Beaulieu', 'Databases', 2000, '#cb2d3e', '#ef473a', 4.6),
  ('Python Crash Course', 'Eric Matthes', 'Programming', 2400, '#11998e', '#38ef7d', 4.8);
