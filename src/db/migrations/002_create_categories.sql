-- Migration: Création de la table categories
-- Description: Stocke les catégories de produits avec support hiérarchique

CREATE TABLE IF NOT EXISTS ecommerce.categories (
    category_id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    parent_category_id INTEGER REFERENCES ecommerce.categories(category_id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour les catégories parentes
CREATE INDEX IF NOT EXISTS idx_categories_parent ON ecommerce.categories(parent_category_id);

-- Index sur le nom pour les recherches
CREATE INDEX IF NOT EXISTS idx_categories_name ON ecommerce.categories(name);

-- Trigger pour mettre à jour updated_at
CREATE TRIGGER update_categories_updated_at
    BEFORE UPDATE ON ecommerce.categories
    FOR EACH ROW
    EXECUTE FUNCTION ecommerce.update_updated_at_column();

-- Contrainte pour empêcher une catégorie d'être son propre parent
ALTER TABLE ecommerce.categories
    ADD CONSTRAINT chk_not_self_parent 
    CHECK (category_id != parent_category_id);

-- Commentaires
COMMENT ON TABLE ecommerce.categories IS 'Table des catégories de produits avec hiérarchie';
COMMENT ON COLUMN ecommerce.categories.parent_category_id IS 'Référence à la catégorie parente (NULL si catégorie principale)';
