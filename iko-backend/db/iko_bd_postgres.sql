-- PostgreSQL Schema for IKO Database
-- Converted from MySQL

-- Create custom types if needed
-- For enums, we'll use CHECK constraints

-- Table: categories
CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL
);

-- Insert data into categories
INSERT INTO categories (id, name) VALUES
(1, 'Nectar bouteille 33'),
(2, 'Nectar bidon 5L'),
(3, 'Pur jus bouteille 33'),
(4, 'Pur jus bidon 5L'),
(5, 'Jus bouteille 33'),
(6, 'Jus bidon 5L'),
(7, 'Cocktail bouteille 33'),
(8, 'Cocktail bidon 5L')
ON CONFLICT (id) DO NOTHING;

-- Reset sequence for categories
SELECT setval('categories_id_seq', COALESCE((SELECT MAX(id) FROM categories), 1));

-- Table: users
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(10) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert data into users
INSERT INTO users (id, name, email, password, role, created_at) VALUES
(2, 'Achi', 'Cuisinier@gmail.com', '$2b$12$o6/TZ/nAGbbJ5juT8/PAFewVtstzZp5bjqcGZ5qiVdNWYTNksyL0C', 'user', '2025-10-01 14:02:16'),
(3, 'Mekingbin Franck KOUADIO', 'bloguerfranck@gmail.com', '$2b$12$NPgXBh951sX6gc2t.JZaiOZ69mObRgQyAurxhWf1YfU46DUagTKrK', 'admin', '2025-10-01 14:37:15'),
(4, 'Ange Honorine Pascale ', 'Angiek@iko.com', '$2b$12$oldXtnRkmjZy/Jmf8lXJw.LazqQ3C87mWnumZ4aPq8wR137jNMb5e', 'admin', '2025-10-01 19:49:11')
ON CONFLICT (email) DO NOTHING;

-- Reset sequence for users
SELECT setval('users_id_seq', COALESCE((SELECT MAX(id) FROM users), 1));

-- Table: products
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INTEGER DEFAULT 0,
  image_url VARCHAR(255),
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert data into products
INSERT INTO products (id, name, description, price, stock, image_url, category_id, created_at) VALUES
(1, 'Nectar Passion33 (Pack24)', 'Nectar description', 16800.00, 10, '/uploads/1759405561178-1759340311151-nectar-passion.jpg', 1, '2025-10-01 14:59:07'),
(2, 'Nectar Passion33 (Pack12)', 'Nectar passio description', 8400.00, 10, '/uploads/1759342781063-1759340311151-nectar-passion.jpg', 1, '2025-10-01 18:19:41'),
(3, 'Nectar Passion bidon', 'Nectar passion description', 8000.00, 10, NULL, 2, '2025-10-01 18:23:19'),
(4, 'Pur jus ananas 33 (Pack24)', '', 16800.00, 10, '/uploads/1759492846480-Anana-btl24.png', 3, '2025-10-01 18:24:42'),
(5, 'Pur jus ananas 33 (Pack12)', '', 8400.00, 10, '/uploads/1759490503241-Ananas-blt.png', 3, '2025-10-01 20:22:25'),
(6, 'Pur jus ananas bidon', '', 8000.00, 10, NULL, 4, '2025-10-01 20:44:05')
ON CONFLICT (id) DO NOTHING;

-- Reset sequence for products
SELECT setval('products_id_seq', COALESCE((SELECT MAX(id) FROM products), 1));

-- Table: orders
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  total_price DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'en attente' CHECK (status IN ('en attente', 'confirmée', 'expédiée', 'livrée', 'annulée')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address TEXT NOT NULL
);

-- Insert data into orders
INSERT INTO orders (id, user_id, total_price, status, created_at, name, phone, address) VALUES
(1, 2, 36000.00, 'confirmée', '2025-10-01 16:36:21', 'Achi', '0500028324', 'Yopougon maroc'),
(2, 3, 16800.00, 'en attente', '2025-10-01 20:25:41', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(3, 3, 16800.00, 'livrée', '2025-10-01 20:26:14', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(4, 3, 50400.00, 'en attente', '2025-10-01 21:02:51', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(5, 2, 50400.00, 'livrée', '2025-10-02 12:03:42', 'Achi', '0500028324', 'Yopougon maroc'),
(6, 2, 67200.00, 'livrée', '2025-10-02 12:27:12', 'Achi', '0500028324', 'Yopougon maroc'),
(7, 2, 33600.00, 'livrée', '2025-10-02 12:31:52', 'Achi', '0500028324', 'Yopougon maroc'),
(8, 2, 8400.00, 'livrée', '2025-10-02 12:36:51', 'Achi', '0500028324', 'Yopougon maroc'),
(9, 2, 8400.00, 'en attente', '2025-10-02 12:41:00', 'Achi', '0500028324', 'Yopougon maroc'),
(10, 3, 8000.00, 'en attente', '2025-10-02 13:55:10', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(11, 3, 8000.00, 'en attente', '2025-10-02 14:03:17', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(12, 3, 8000.00, 'en attente', '2025-10-02 14:07:42', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(13, 3, 8000.00, 'confirmée', '2025-10-02 14:07:48', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(14, 3, 8400.00, 'en attente', '2025-10-02 15:20:18', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(15, 3, 8400.00, 'en attente', '2025-10-02 15:33:29', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(16, 3, 8400.00, 'en attente', '2025-10-02 15:38:20', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(17, 3, 16800.00, 'en attente', '2025-10-02 15:41:09', 'Achi', '0500028324', 'Yopougon maroc'),
(18, 3, 16800.00, 'en attente', '2025-10-02 15:47:26', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(19, 3, 33600.00, 'en attente', '2025-10-02 16:01:31', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(20, 3, 33600.00, 'confirmée', '2025-10-02 16:05:59', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(21, 3, 33600.00, 'en attente', '2025-10-02 16:06:44', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(23, 2, 33600.00, 'confirmée', '2025-10-03 15:59:50', 'Achi', '0500028324', 'Yopougon maroc'),
(24, 3, 16800.00, 'en attente', '2025-10-03 20:28:17', 'Mekingbin Franck KOUADIO', '0500028324', 'Yopougon maroc'),
(25, 3, 50400.00, 'confirmée', '2025-10-03 20:37:24', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(26, 3, 16800.00, 'confirmée', '2025-10-03 20:55:39', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito')
ON CONFLICT (id) DO NOTHING;

-- Reset sequence for orders
SELECT setval('orders_id_seq', COALESCE((SELECT MAX(id) FROM orders), 1));

-- Table: order_items
CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  price DECIMAL(10,2) NOT NULL
);

-- Insert data into order_items
INSERT INTO order_items (id, order_id, product_id, quantity, price) VALUES
(1, 1, 1, 3, 12000.00),
(2, 2, 1, 1, 16800.00),
(3, 3, 1, 1, 16800.00),
(4, 4, 1, 3, 16800.00),
(5, 5, 1, 1, 16800.00),
(6, 5, 2, 1, 8400.00),
(7, 5, 5, 1, 8400.00),
(8, 5, 4, 1, 16800.00),
(9, 6, 1, 2, 16800.00),
(10, 6, 4, 2, 16800.00),
(11, 7, 4, 2, 16800.00),
(12, 8, 2, 1, 8400.00),
(13, 9, 2, 1, 8400.00),
(14, 10, 3, 1, 8000.00),
(15, 11, 3, 1, 8000.00),
(16, 12, 3, 1, 8000.00),
(17, 13, 3, 1, 8000.00),
(18, 14, 2, 1, 8400.00),
(19, 15, 2, 1, 8400.00),
(20, 16, 2, 1, 8400.00),
(21, 17, 2, 2, 8400.00),
(22, 18, 2, 2, 8400.00),
(23, 19, 2, 4, 8400.00),
(24, 20, 2, 4, 8400.00),
(25, 21, 2, 4, 8400.00),
(27, 23, 1, 2, 16800.00),
(28, 24, 1, 1, 16800.00),
(29, 25, 2, 4, 8400.00),
(30, 25, 5, 2, 8400.00),
(31, 26, 1, 1, 16800.00)
ON CONFLICT (id) DO NOTHING;

-- Reset sequence for order_items
SELECT setval('order_items_id_seq', COALESCE((SELECT MAX(id) FROM order_items), 1));

-- Table: payment_methods
CREATE TABLE IF NOT EXISTS payment_methods (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) UNIQUE NOT NULL,
  description VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert data into payment_methods
INSERT INTO payment_methods (id, name, description, created_at, updated_at) VALUES
(1, 'orange', 'Orange Money', '2025-10-02 12:12:08', '2025-10-02 12:12:08'),
(2, 'mtn', 'MTN Mobile Money', '2025-10-02 12:12:08', '2025-10-02 12:12:08'),
(3, 'wave', 'Wave', '2025-10-02 12:12:08', '2025-10-02 12:12:08'),
(4, 'visa', 'Visa Card', '2025-10-02 12:12:08', '2025-10-02 12:12:08'),
(5, 'cod', 'Payer à la livraison', '2025-10-02 12:51:29', '2025-10-02 12:51:29')
ON CONFLICT (name) DO NOTHING;

-- Reset sequence for payment_methods
SELECT setval('payment_methods_id_seq', COALESCE((SELECT MAX(id) FROM payment_methods), 1));

-- Table: payments
CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  payment_method VARCHAR(50) NOT NULL,
  payment_id VARCHAR(100) UNIQUE NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'cancelled')),
  transaction_details TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  gateway VARCHAR(50) DEFAULT 'flutterwave',
  transaction_id VARCHAR(100),
  reference VARCHAR(100)
);

-- Table: cart_items
CREATE TABLE IF NOT EXISTS cart_items (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1
);

-- Table: messages
CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied'))
);
