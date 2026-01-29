-- Migration: Création de la table users
-- Description: Stocke les informations des utilisateurs

-- Créer le schéma ecommerce s'il n'existe pas
CREATE SCHEMA IF NOT EXISTS ecommerce;

-- Créer le type ENUM pour les rôles
DO $$ BEGIN
    CREATE TYPE ecommerce.user_role AS ENUM ('user', 'admin');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Table users
CREATE TABLE IF NOT EXISTS ecommerce.users (
    user_id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ecommerce.user_role DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index sur l'email pour les recherches rapides
CREATE INDEX IF NOT EXISTS idx_users_email ON ecommerce.users(email);

-- Index sur le rôle
CREATE INDEX IF NOT EXISTS idx_users_role ON ecommerce.users(role);

-- Fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION ecommerce.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour mettre à jour updated_at
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON ecommerce.users
    FOR EACH ROW
    EXECUTE FUNCTION ecommerce.update_updated_at_column();

-- Commentaires
COMMENT ON TABLE ecommerce.users IS 'Table des utilisateurs du système e-commerce';
COMMENT ON COLUMN ecommerce.users.user_id IS 'Identifiant unique de l''utilisateur';
COMMENT ON COLUMN ecommerce.users.email IS 'Adresse email de l''utilisateur (unique)';
COMMENT ON COLUMN ecommerce.users.password_hash IS 'Hash du mot de passe (bcrypt)';
COMMENT ON COLUMN ecommerce.users.role IS 'Rôle de l''utilisateur (user ou admin)';
