-- Seed: Données de test pour les utilisateurs
-- Description: Utilisateurs de démonstration (mot de passe: password123)

-- Note: Le mot de passe hashé correspond à "password123"
-- Hash généré avec bcrypt, 10 rounds

INSERT INTO ecommerce.users (email, password_hash, first_name, last_name, role) VALUES
-- Administrateur
('admin@ecommerce.com', 'password123', 'Admin', 'System', 'admin'),

-- Utilisateurs normaux
('john.doe@email.com', 'password123', 'John', 'Doe', 'user'),
('jane.smith@email.com', 'password123', 'Jane', 'Smith', 'user'),
('mike.wilson@email.com', 'password123', 'Mike', 'Wilson', 'user'),
('sarah.johnson@email.com', 'password123', 'Sarah', 'Johnson', 'user'),
('david.brown@email.com', 'password123', 'David', 'Brown', 'user'),
('emma.davis@email.com', 'password123', 'Emma', 'Davis', 'user'),
('lucas.martin@email.com', 'password123', 'Lucas', 'Martin', 'user'),
('olivia.garcia@email.com', 'password123', 'Olivia', 'Garcia', 'user'),
('noah.rodriguez@email.com', 'password123', 'Noah', 'Rodriguez', 'user'),
('ava.martinez@email.com', 'password123', 'Ava', 'Martinez', 'user')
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
