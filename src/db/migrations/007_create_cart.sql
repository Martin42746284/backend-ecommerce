-- Migration: Création de la table cart
-- Description: Stocke le panier d'achat des utilisateurs

CREATE TABLE IF NOT EXISTS ecommerce.cart (
    cart_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES ecommerce.users(user_id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES ecommerce.products(product_id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, product_id)
);

-- Index pour récupérer le panier d'un utilisateur
CREATE INDEX IF NOT EXISTS idx_cart_user ON ecommerce.cart(user_id);

-- Index pour les recherches par produit
CREATE INDEX IF NOT EXISTS idx_cart_product ON ecommerce.cart(product_id);

-- Index composite pour les requêtes fréquentes
CREATE INDEX IF NOT EXISTS idx_cart_user_product ON ecommerce.cart(user_id, product_id);

-- Trigger pour mettre à jour updated_at
CREATE TRIGGER update_cart_updated_at
    BEFORE UPDATE ON ecommerce.cart
    FOR EACH ROW
    EXECUTE FUNCTION ecommerce.update_updated_at_column();

-- Fonction pour vérifier le stock disponible lors de l'ajout au panier
CREATE OR REPLACE FUNCTION ecommerce.check_cart_stock()
RETURNS TRIGGER AS $$
DECLARE
    available_stock INTEGER;
BEGIN
    SELECT stock_quantity INTO available_stock
    FROM ecommerce.products
    WHERE product_id = NEW.product_id;
    
    IF available_stock < NEW.quantity THEN
        RAISE EXCEPTION 'Insufficient stock. Only % items available', available_stock;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour vérifier le stock lors de l'ajout/modification du panier
CREATE TRIGGER check_stock_before_cart_update
    BEFORE INSERT OR UPDATE ON ecommerce.cart
    FOR EACH ROW
    EXECUTE FUNCTION ecommerce.check_cart_stock();

-- Vue pour obtenir le panier avec les détails des produits
CREATE OR REPLACE VIEW ecommerce.cart_details AS
SELECT 
    c.cart_id,
    c.user_id,
    c.product_id,
    c.quantity,
    c.added_at,
    c.updated_at,
    p.name AS product_name,
    p.price AS unit_price,
    p.image_url,
    p.stock_quantity,
    (c.quantity * p.price) AS subtotal
FROM ecommerce.cart c
INNER JOIN ecommerce.products p ON c.product_id = p.product_id;

-- Commentaires
COMMENT ON TABLE ecommerce.cart IS 'Table du panier d''achat des utilisateurs';
COMMENT ON VIEW ecommerce.cart_details IS 'Vue enrichie du panier avec les détails des produits';
