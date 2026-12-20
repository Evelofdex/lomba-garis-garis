-- C'Sweet Database Schema (PostgreSQL)

CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    price INTEGER NOT NULL,
    tone VARCHAR(20) NOT NULL,
    image VARCHAR(255) NOT NULL,
    badge VARCHAR(50),
    illustration VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS toppings (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    order_code VARCHAR(50) NOT NULL UNIQUE,
    customer_name VARCHAR(100) NOT NULL,
    whatsapp VARCHAR(30) NOT NULL,
    address TEXT NOT NULL,
    total INTEGER NOT NULL,
    status VARCHAR(30) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    product_id VARCHAR(50) REFERENCES products(id),
    product_name VARCHAR(100) NOT NULL,
    price INTEGER NOT NULL,
    toppings TEXT
);

-- Seed initial data
INSERT INTO products (id, name, description, price, tone, image, badge, illustration) VALUES
('signature', 'C''Sweet Signature C''Sweet Bowl', 'C''Sweet ubi & taro, dua jelly, boba karamel, red bean, dan kuah susu creamy.', 38000, 'apricot', '/csweet-signature.png', 'ONLINE ONLY', 'signature'),
('taro', 'Taro & Velvet Milk Bowl', 'Ekstra C''Sweet taro, jelly taro, red bean, dan velvet milk yang lembut.', 35000, 'lilac', '/csweet-taro.png', NULL, 'taro'),
('custom', 'Build Your Own Bowl', 'Susun sendiri: pilih base susu, dua jenis C''Sweet, dan tiga topping favoritmu.', 40000, 'cream', '/csweet-custom.png', NULL, 'custom')
ON CONFLICT (id) DO NOTHING;

INSERT INTO toppings (name) VALUES
('Jelly Taro'),
('Jelly Chrysanthemum'),
('Boba Karamel'),
('Kacang Merah'),
('Buah Longan'),
('Cincau Hitam')
ON CONFLICT (name) DO NOTHING;
