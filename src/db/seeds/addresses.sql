-- Seed: Données de test pour les adresses
-- Description: Adresses de livraison des utilisateurs

-- Adresses pour John Doe (user_id = 2)
INSERT INTO ecommerce.addresses (user_id, street, city, postal_code, country, is_default) VALUES
((SELECT user_id FROM ecommerce.users WHERE email = 'john.doe@email.com'), '123 Main Street', 'Paris', '75001', 'France', true),
((SELECT user_id FROM ecommerce.users WHERE email = 'john.doe@email.com'), '456 Work Avenue', 'Paris', '75008', 'France', false);

-- Adresses pour Jane Smith (user_id = 3)
INSERT INTO ecommerce.addresses (user_id, street, city, postal_code, country, is_default) VALUES
((SELECT user_id FROM ecommerce.users WHERE email = 'jane.smith@email.com'), '789 Oak Road', 'Lyon', '69001', 'France', true),
((SELECT user_id FROM ecommerce.users WHERE email = 'jane.smith@email.com'), '321 Pine Street', 'Lyon', '69002', 'France', false);

-- Adresses pour Mike Wilson (user_id = 4)
INSERT INTO ecommerce.addresses (user_id, street, city, postal_code, country, is_default) VALUES
((SELECT user_id FROM ecommerce.users WHERE email = 'mike.wilson@email.com'), '555 Elm Street', 'Marseille', '13001', 'France', true);

-- Adresses pour Sarah Johnson (user_id = 5)
INSERT INTO ecommerce.addresses (user_id, street, city, postal_code, country, is_default) VALUES
((SELECT user_id FROM ecommerce.users WHERE email = 'sarah.johnson@email.com'), '777 Maple Avenue', 'Toulouse', '31000', 'France', true),
((SELECT user_id FROM ecommerce.users WHERE email = 'sarah.johnson@email.com'), '888 Cedar Lane', 'Toulouse', '31100', 'France', false),
((SELECT user_id FROM ecommerce.users WHERE email = 'sarah.johnson@email.com'), '999 Birch Court', 'Toulouse', '31200', 'France', false);

-- Adresses pour les autres utilisateurs
INSERT INTO ecommerce.addresses (user_id, street, city, postal_code, country, is_default) VALUES
((SELECT user_id FROM ecommerce.users WHERE email = 'david.brown@email.com'), '111 Boulevard de la Liberté', 'Nice', '06000', 'France', true),
((SELECT user_id FROM ecommerce.users WHERE email = 'emma.davis@email.com'), '222 Rue de la Paix', 'Nantes', '44000', 'France', true),
((SELECT user_id FROM ecommerce.users WHERE email = 'lucas.martin@email.com'), '333 Avenue des Champs', 'Strasbourg', '67000', 'France', true),
((SELECT user_id FROM ecommerce.users WHERE email = 'olivia.garcia@email.com'), '444 Rue Victor Hugo', 'Bordeaux', '33000', 'France', true),
((SELECT user_id FROM ecommerce.users WHERE email = 'noah.rodriguez@email.com'), '555 Place de la République', 'Lille', '59000', 'France', true),
((SELECT user_id FROM ecommerce.users WHERE email = 'ava.martinez@email.com'), '666 Cours Mirabeau', 'Montpellier', '34000', 'France', true);

-- Afficher les adresses créées
SELECT 
    u.email,
    u.first_name,
    u.last_name,
    a.street,
    a.city,
    a.postal_code,
    a.country,
    a.is_default
FROM ecommerce.addresses a
INNER JOIN ecommerce.users u ON a.user_id = u.user_id
ORDER BY u.user_id, a.is_default DESC;

-- Statistiques
SELECT 
    COUNT(*) AS total_adresses,
    COUNT(DISTINCT user_id) AS utilisateurs_avec_adresses,
    COUNT(CASE WHEN is_default THEN 1 END) AS adresses_par_defaut
FROM ecommerce.addresses;
