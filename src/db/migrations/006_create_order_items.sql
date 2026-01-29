-- Migration: Création de la table order_items
-- Description: Stocke les produits contenus dans chaque commande

CREATE TABLE IF NOT EXISTS ecommerce.order_items (
    order_item_id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES ecommerce.orders(order_id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES ecommerce.products(product_id) ON DELETE RESTRICT,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour récupérer les items d'une commande
CREATE INDEX IF NOT EXISTS idx_order_items_order ON ecommerce.order_items(order_id);

-- Index pour les statistiques par produit
CREATE INDEX IF NOT EXISTS idx_order_items_product ON ecommerce.order_items(product_id);

-- Fonction pour mettre à jour le stock après création d'une commande
CREATE OR REPLACE FUNCTION ecommerce.decrease_product_stock()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE ecommerce.products
    SET stock_quantity = stock_quantity - NEW.quantity
    WHERE product_id = NEW.product_id;
    
    -- Vérifier que le stock n'est pas négatif
    IF (SELECT stock_quantity FROM ecommerce.products WHERE product_id = NEW.product_id) < 0 THEN
        RAISE EXCEPTION 'Insufficient stock for product %', NEW.product_id;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Fonction pour restaurer le stock lors d'une annulation
CREATE OR REPLACE FUNCTION ecommerce.restore_product_stock()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'annulée' AND OLD.status != 'annulée' THEN
        UPDATE ecommerce.products p
        SET stock_quantity = stock_quantity + oi.quantity
        FROM ecommerce.order_items oi
        WHERE oi.order_id = NEW.order_id
          AND oi.product_id = p.product_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour restaurer le stock lors de l'annulation d'une commande
CREATE TRIGGER restore_stock_on_cancel
    AFTER UPDATE ON ecommerce.orders
    FOR EACH ROW
    WHEN (NEW.status = 'annulée' AND OLD.status != 'annulée')
    EXECUTE FUNCTION ecommerce.restore_product_stock();

-- Commentaires
COMMENT ON TABLE ecommerce.order_items IS 'Table des produits contenus dans les commandes';
COMMENT ON COLUMN ecommerce.order_items.unit_price IS 'Prix unitaire du produit au moment de la commande';
COMMENT ON COLUMN ecommerce.order_items.quantity IS 'Quantité commandée du produit';
