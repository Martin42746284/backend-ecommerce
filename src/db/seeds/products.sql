-- Seed: Données de test pour les produits
-- Description: Produits de démonstration pour le système e-commerce

-- Produits Smartphones
INSERT INTO ecommerce.products (name, description, price, stock_quantity, category_id, image_url) VALUES
('iPhone 15 Pro', 'Dernier iPhone avec puce A17 Pro, écran Super Retina XDR 6.1 pouces', 1299.99, 50, (SELECT category_id FROM ecommerce.categories WHERE name = 'Smartphones'), 'https://example.com/iphone15pro.jpg'),
('Samsung Galaxy S24', 'Smartphone Samsung avec écran AMOLED 6.2 pouces et caméra 50MP', 999.99, 75, (SELECT category_id FROM ecommerce.categories WHERE name = 'Smartphones'), 'https://example.com/galaxys24.jpg'),
('Google Pixel 8', 'Smartphone Google avec intelligence artificielle avancée', 699.99, 60, (SELECT category_id FROM ecommerce.categories WHERE name = 'Smartphones'), 'https://example.com/pixel8.jpg'),
('OnePlus 12', 'Smartphone performant avec charge rapide 100W', 799.99, 40, (SELECT category_id FROM ecommerce.categories WHERE name = 'Smartphones'), 'https://example.com/oneplus12.jpg'),
('Xiaomi 14', 'Excellent rapport qualité-prix, écran AMOLED 120Hz', 599.99, 80, (SELECT category_id FROM ecommerce.categories WHERE name = 'Smartphones'), 'https://example.com/xiaomi14.jpg');

-- Produits Ordinateurs
INSERT INTO ecommerce.products (name, description, price, stock_quantity, category_id, image_url) VALUES
('MacBook Pro 14"', 'Ordinateur portable Apple avec puce M3, 16GB RAM, 512GB SSD', 2299.99, 30, (SELECT category_id FROM ecommerce.categories WHERE name = 'Ordinateurs'), 'https://example.com/macbookpro14.jpg'),
('Dell XPS 15', 'PC portable premium avec écran 4K, Intel i7, 32GB RAM', 1899.99, 25, (SELECT category_id FROM ecommerce.categories WHERE name = 'Ordinateurs'), 'https://example.com/dellxps15.jpg'),
('HP Pavilion', 'Ordinateur portable polyvalent pour le quotidien', 799.99, 50, (SELECT category_id FROM ecommerce.categories WHERE name = 'Ordinateurs'), 'https://example.com/hppavilion.jpg'),
('Lenovo ThinkPad', 'PC professionnel robuste et performant', 1299.99, 35, (SELECT category_id FROM ecommerce.categories WHERE name = 'Ordinateurs'), 'https://example.com/thinkpad.jpg'),
('ASUS ROG Gaming', 'PC portable gaming avec RTX 4070, 144Hz', 1799.99, 20, (SELECT category_id FROM ecommerce.categories WHERE name = 'Ordinateurs'), 'https://example.com/asusrog.jpg');

-- Produits Audio & Vidéo
INSERT INTO ecommerce.products (name, description, price, stock_quantity, category_id, image_url) VALUES
('AirPods Pro 2', 'Écouteurs sans fil Apple avec réduction de bruit active', 249.99, 100, (SELECT category_id FROM ecommerce.categories WHERE name = 'Audio & Vidéo'), 'https://example.com/airpodspro2.jpg'),
('Sony WH-1000XM5', 'Casque audio premium avec meilleure réduction de bruit', 399.99, 60, (SELECT category_id FROM ecommerce.categories WHERE name = 'Audio & Vidéo'), 'https://example.com/sonywh1000xm5.jpg'),
('JBL Flip 6', 'Enceinte Bluetooth portable étanche', 129.99, 90, (SELECT category_id FROM ecommerce.categories WHERE name = 'Audio & Vidéo'), 'https://example.com/jblflip6.jpg'),
('Bose QuietComfort', 'Écouteurs avec confort exceptionnel', 299.99, 70, (SELECT category_id FROM ecommerce.categories WHERE name = 'Audio & Vidéo'), 'https://example.com/boseqc.jpg'),
('GoPro Hero 12', 'Caméra d''action 5.3K ultra résistante', 449.99, 45, (SELECT category_id FROM ecommerce.categories WHERE name = 'Audio & Vidéo'), 'https://example.com/gopro12.jpg');

-- Produits Vêtements Homme
INSERT INTO ecommerce.products (name, description, price, stock_quantity, category_id, image_url) VALUES
('T-shirt Coton Bio', 'T-shirt basique en coton biologique, plusieurs couleurs', 29.99, 200, (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements Homme'), 'https://example.com/tshirt-homme.jpg'),
('Jean Slim Fit', 'Jean homme coupe ajustée, denim stretch', 79.99, 150, (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements Homme'), 'https://example.com/jean-homme.jpg'),
('Chemise Oxford', 'Chemise classique en coton Oxford', 59.99, 120, (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements Homme'), 'https://example.com/chemise-homme.jpg'),
('Veste en Cuir', 'Veste en cuir véritable style motard', 299.99, 40, (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements Homme'), 'https://example.com/veste-cuir.jpg'),
('Sweat à Capuche', 'Hoodie confortable en coton mélangé', 49.99, 180, (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements Homme'), 'https://example.com/hoodie-homme.jpg');

-- Produits Vêtements Femme
INSERT INTO ecommerce.products (name, description, price, stock_quantity, category_id, image_url) VALUES
('Robe d''été', 'Robe légère et fluide pour l''été', 69.99, 100, (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements Femme'), 'https://example.com/robe-ete.jpg'),
('Jupe Midi', 'Jupe mi-longue élégante, plusieurs couleurs', 54.99, 85, (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements Femme'), 'https://example.com/jupe-midi.jpg'),
('Blouse Soie', 'Blouse en soie naturelle, coupe fluide', 89.99, 60, (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements Femme'), 'https://example.com/blouse-soie.jpg'),
('Pantalon Tailleur', 'Pantalon de tailleur coupe droite', 79.99, 90, (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements Femme'), 'https://example.com/pantalon-tailleur.jpg'),
('Pull Cachemire', 'Pull doux en cachemire, couleurs pastel', 149.99, 55, (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements Femme'), 'https://example.com/pull-cachemire.jpg');

-- Produits Fitness
INSERT INTO ecommerce.products (name, description, price, stock_quantity, category_id, image_url) VALUES
('Tapis de Yoga', 'Tapis de yoga antidérapant 6mm d''épaisseur', 39.99, 120, (SELECT category_id FROM ecommerce.categories WHERE name = 'Fitness'), 'https://example.com/tapis-yoga.jpg'),
('Haltères Réglables', 'Set d''haltères ajustables 2-24kg', 199.99, 50, (SELECT category_id FROM ecommerce.categories WHERE name = 'Fitness'), 'https://example.com/halteres.jpg'),
('Bande de Résistance', 'Set de 5 bandes élastiques différentes résistances', 24.99, 150, (SELECT category_id FROM ecommerce.categories WHERE name = 'Fitness'), 'https://example.com/bandes-resistance.jpg'),
('Corde à Sauter', 'Corde à sauter professionnelle avec compteur', 19.99, 200, (SELECT category_id FROM ecommerce.categories WHERE name = 'Fitness'), 'https://example.com/corde-sauter.jpg'),
('Kettlebell 12kg', 'Kettlebell en fonte avec revêtement vinyle', 49.99, 80, (SELECT category_id FROM ecommerce.categories WHERE name = 'Fitness'), 'https://example.com/kettlebell.jpg');

-- Produits Cuisine
INSERT INTO ecommerce.products (name, description, price, stock_quantity, category_id, image_url) VALUES
('Robot Cuiseur', 'Robot multifonction programmable 12 modes', 399.99, 35, (SELECT category_id FROM ecommerce.categories WHERE name = 'Cuisine'), 'https://example.com/robot-cuiseur.jpg'),
('Set de Couteaux', 'Set de 6 couteaux professionnels avec bloc', 149.99, 60, (SELECT category_id FROM ecommerce.categories WHERE name = 'Cuisine'), 'https://example.com/set-couteaux.jpg'),
('Blender Haute Vitesse', 'Blender puissant 1500W pour smoothies', 129.99, 70, (SELECT category_id FROM ecommerce.categories WHERE name = 'Cuisine'), 'https://example.com/blender.jpg'),
('Poêle Antiadhésive', 'Poêle 28cm revêtement céramique', 59.99, 100, (SELECT category_id FROM ecommerce.categories WHERE name = 'Cuisine'), 'https://example.com/poele.jpg'),
('Cafetière Expresso', 'Machine à café automatique avec mousseur', 299.99, 45, (SELECT category_id FROM ecommerce.categories WHERE name = 'Cuisine'), 'https://example.com/cafetiere.jpg');

-- Produits Meubles
INSERT INTO ecommerce.products (name, description, price, stock_quantity, category_id, image_url) VALUES
('Canapé 3 Places', 'Canapé moderne en tissu, gris anthracite', 899.99, 20, (SELECT category_id FROM ecommerce.categories WHERE name = 'Meubles'), 'https://example.com/canape.jpg'),
('Table Basse', 'Table basse en bois et métal style industriel', 199.99, 40, (SELECT category_id FROM ecommerce.categories WHERE name = 'Meubles'), 'https://example.com/table-basse.jpg'),
('Bibliothèque', 'Étagère murale 5 niveaux en bois massif', 249.99, 30, (SELECT category_id FROM ecommerce.categories WHERE name = 'Meubles'), 'https://example.com/bibliotheque.jpg'),
('Lit Queen Size', 'Lit avec tête de lit capitonnée', 699.99, 15, (SELECT category_id FROM ecommerce.categories WHERE name = 'Meubles'), 'https://example.com/lit-queen.jpg'),
('Bureau Gaming', 'Bureau ergonomique avec support écran', 399.99, 25, (SELECT category_id FROM ecommerce.categories WHERE name = 'Meubles'), 'https://example.com/bureau-gaming.jpg');

-- Afficher les statistiques
SELECT 
    c.name AS categorie,
    COUNT(p.product_id) AS nombre_produits,
    MIN(p.price) AS prix_min,
    MAX(p.price) AS prix_max,
    AVG(p.price)::NUMERIC(10,2) AS prix_moyen,
    SUM(p.stock_quantity) AS stock_total
FROM ecommerce.categories c
LEFT JOIN ecommerce.products p ON c.category_id = p.category_id
WHERE c.parent_category_id IS NOT NULL
GROUP BY c.name
ORDER BY nombre_produits DESC;

-- Total général
SELECT 
    COUNT(*) AS total_produits,
    SUM(stock_quantity) AS stock_total,
    MIN(price) AS prix_minimum,
    MAX(price) AS prix_maximum,
    AVG(price)::NUMERIC(10,2) AS prix_moyen
FROM ecommerce.products;
