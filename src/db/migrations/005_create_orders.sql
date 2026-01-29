-- Migration: Création de la table orders
-- Description: Stocke les commandes des utilisateurs

-- Créer le type ENUM pour les statuts de commande
DO $$ BEGIN
    CREATE TYPE ecommerce.order_status AS ENUM (
        'en attente', 
        'confirmée', 
        'en préparation', 
        'expédiée', 
        'livrée', 
        'annulée'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS ecommerce.orders (
    order_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES ecommerce.users(user_id) ON DELETE CASCADE,
    address_id INTEGER REFERENCES ecommerce.addresses(address_id) ON DELETE SET NULL,
    total_amount NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0),
    status ecommerce.order_status DEFAULT 'en attente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour récupérer les commandes d'un utilisateur
CREATE INDEX IF NOT EXISTS idx_orders_user ON ecommerce.orders(user_id);

-- Index pour rechercher par statut
CREATE INDEX IF NOT EXISTS idx_orders_status ON ecommerce.orders(status);

-- Index pour rechercher par date
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON ecommerce.orders(created_at DESC);

-- Index composite pour requêtes fréquentes
CREATE INDEX IF NOT EXISTS idx_orders_user_status ON ecommerce.orders(user_id, status);

-- Trigger pour mettre à jour updated_at
CREATE TRIGGER update_orders_updated_at
    BEFORE UPDATE ON ecommerce.orders
    FOR EACH ROW
    EXECUTE FUNCTION ecommerce.update_updated_at_column();

-- Fonction pour logger les changements de statut
CREATE TABLE IF NOT EXISTS ecommerce.order_status_history (
    history_id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES ecommerce.orders(order_id) ON DELETE CASCADE,
    old_status ecommerce.order_status,
    new_status ecommerce.order_status NOT NULL,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    changed_by INTEGER REFERENCES ecommerce.users(user_id)
);

-- Trigger pour logger les changements de statut
CREATE OR REPLACE FUNCTION ecommerce.log_order_status_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status IS DISTINCT FROM NEW.status THEN
        INSERT INTO ecommerce.order_status_history (order_id, old_status, new_status)
        VALUES (NEW.order_id, OLD.status, NEW.status);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER track_order_status_changes
    AFTER UPDATE ON ecommerce.orders
    FOR EACH ROW
    EXECUTE FUNCTION ecommerce.log_order_status_change();

-- Commentaires
COMMENT ON TABLE ecommerce.orders IS 'Table des commandes des utilisateurs';
COMMENT ON COLUMN ecommerce.orders.status IS 'Statut actuel de la commande';
COMMENT ON TABLE ecommerce.order_status_history IS 'Historique des changements de statut des commandes';
