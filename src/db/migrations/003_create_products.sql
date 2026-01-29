-- Migration: Création de la table products
-- Description: Stocke les informations des produits

CREATE TABLE IF NOT EXISTS ecommerce.products (
    product_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    stock_quantity INTEGER NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
    category_id INTEGER REFERENCES ecommerce.categories(category_id) ON DELETE SET NULL,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour les recherches par catégorie
CREATE INDEX IF NOT EXISTS idx_products_category ON ecommerce.products(category_id);

-- Index pour les recherches par nom
CREATE INDEX IF NOT EXISTS idx_products_name ON ecommerce.products(name);

-- Index pour les recherches par prix
CREATE INDEX IF NOT EXISTS idx_products_price ON ecommerce.products(price);

-- Index pour les recherches full-text sur nom et description
CREATE INDEX IF NOT EXISTS idx_products_search ON ecommerce.products 
    USING gin(to_tsvector('french', name || ' ' || COALESCE(description, '')));

-- Index pour les produits en stock
CREATE INDEX IF NOT EXISTS idx_products_in_stock ON ecommerce.products(stock_quantity) 
    WHERE stock_quantity > 0;

-- Trigger pour mettre à jour updated_at
CREATE TRIGGER update_products_updated_at
    BEFORE UPDATE ON ecommerce.products
    FOR EACH ROW
    EXECUTE FUNCTION ecommerce.update_updated_at_column();

-- Commentaires
COMMENT ON TABLE ecommerce.products IS 'Table des produits disponibles à la vente';
COMMENT ON COLUMN ecommerce.products.price IS 'Prix unitaire du produit (positif)';
COMMENT ON COLUMN ecommerce.products.stock_quantity IS 'Quantité disponible en stock';
