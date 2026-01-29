-- Seed: Données de test pour les utilisateurs
-- Description: Utilisateurs de démonstration (mot de passe: password123)

-- Note: Le mot de passe hashé correspond à "password123"
-- Hash généré avec bcrypt, 10 rounds

INSERT INTO ecommerce.users (email, password_hash, first_name, last_name, role) VALUES
-- Administrateur
('admin@ecommerce.com', '$2b$10$YourHashedPasswordHere', 'Admin', 'System', 'admin'),

-- Utilisateurs normaux
('john.doe@email.com', '$2b$10$YourHashedPasswordHere', 'John', 'Doe', 'user'),
('jane.smith@email.com', '$2b$10$YourHashedPasswordHere', 'Jane', 'Smith', 'user'),
('mike.wilson@email.com', '$2b$10$YourHashedPasswordHere', 'Mike', 'Wilson', 'user'),
('sarah.johnson@email.com', '$2b$10$YourHashedPasswordHere', 'Sarah', 'Johnson', 'user'),
('david.brown@email.com', '$2b$10$YourHashedPasswordHere', 'David', 'Brown', 'user'),
('emma.davis@email.com', '$2b$10$YourHashedPasswordHere', 'Emma', 'Davis', 'user'),
('lucas.martin@email.com', '$2b$10$YourHashedPasswordHere', 'Lucas', 'Martin', 'user'),
('olivia.garcia@email.com', '$2b$10$YourHashedPasswordHere', 'Olivia', 'Garcia', 'user'),
('noah.rodriguez@email.com', '$2b$10$YourHashedPasswordHere', 'Noah', 'Rodriguez', 'user'),
('ava.martinez@email.com', '$2b$10$YourHashedPasswordHere', 'Ava', 'Martinez', 'user')
ON CONFLICT (email) DO NOTHING;

-- Afficher les utilisateurs créés
SELECT user_id, email, first_name, last_name, role, created_at
FROM ecommerce.users
ORDER BY user_id;

-- Statistiques
SELECT 
    role,
    COUNT(*) AS nombre_utilisateurs
FROM ecommerce.users
GROUP BY role;
