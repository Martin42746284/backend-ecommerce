-- Migration: Création de la table addresses
-- Description: Stocke les adresses de livraison des utilisateurs

CREATE TABLE IF NOT EXISTS ecommerce.addresses (
    address_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES ecommerce.users(user_id) ON DELETE CASCADE,
    street VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour récupérer les adresses d'un utilisateur
CREATE INDEX IF NOT EXISTS idx_addresses_user ON ecommerce.addresses(user_id);

-- Index pour les adresses par défaut
CREATE INDEX IF NOT EXISTS idx_addresses_default ON ecommerce.addresses(user_id, is_default) 
    WHERE is_default = TRUE;

-- Trigger pour mettre à jour updated_at
CREATE TRIGGER update_addresses_updated_at
    BEFORE UPDATE ON ecommerce.addresses
    FOR EACH ROW
    EXECUTE FUNCTION ecommerce.update_updated_at_column();

-- Fonction pour s'assurer qu'un seul adresse par défaut par utilisateur
CREATE OR REPLACE FUNCTION ecommerce.check_single_default_address()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.is_default = TRUE THEN
        UPDATE ecommerce.addresses 
        SET is_default = FALSE 
        WHERE user_id = NEW.user_id 
          AND address_id != COALESCE(NEW.address_id, -1)
          AND is_default = TRUE;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour gérer l'adresse par défaut unique
CREATE TRIGGER ensure_single_default_address
    BEFORE INSERT OR UPDATE ON ecommerce.addresses
    FOR EACH ROW
    WHEN (NEW.is_default = TRUE)
    EXECUTE FUNCTION ecommerce.check_single_default_address();

-- Commentaires
COMMENT ON TABLE ecommerce.addresses IS 'Table des adresses de livraison des utilisateurs';
COMMENT ON COLUMN ecommerce.addresses.is_default IS 'Indique si c''est l''adresse par défaut de l''utilisateur';
