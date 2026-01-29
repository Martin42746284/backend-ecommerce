-- Seed: Données de test pour les catégories
-- Description: Catégories de produits avec hiérarchie

-- Catégories principales
INSERT INTO ecommerce.categories (name, description, parent_category_id) VALUES
('Électronique', 'Appareils et accessoires électroniques', NULL),
('Vêtements', 'Vêtements pour hommes, femmes et enfants', NULL),
('Maison & Jardin', 'Articles pour la maison et le jardin', NULL),
('Sports & Loisirs', 'Équipements sportifs et articles de loisirs', NULL),
('Livres & Médias', 'Livres, films, musique et jeux', NULL),
('Beauté & Santé', 'Produits de beauté et de santé', NULL),
('Alimentation', 'Produits alimentaires et boissons', NULL),
('Jouets & Jeux', 'Jouets et jeux pour enfants', NULL)
ON CONFLICT (name) DO NOTHING;

-- Sous-catégories Électronique
INSERT INTO ecommerce.categories (name, description, parent_category_id) VALUES
('Smartphones', 'Téléphones intelligents et accessoires', (SELECT category_id FROM ecommerce.categories WHERE name = 'Électronique')),
('Ordinateurs', 'Ordinateurs portables et de bureau', (SELECT category_id FROM ecommerce.categories WHERE name = 'Électronique')),
('Tablettes', 'Tablettes tactiles', (SELECT category_id FROM ecommerce.categories WHERE name = 'Électronique')),
('Accessoires Tech', 'Câbles, chargeurs, coques, etc.', (SELECT category_id FROM ecommerce.categories WHERE name = 'Électronique')),
('Audio & Vidéo', 'Écouteurs, enceintes, caméras', (SELECT category_id FROM ecommerce.categories WHERE name = 'Électronique'))
ON CONFLICT (name) DO NOTHING;

-- Sous-catégories Vêtements
INSERT INTO ecommerce.categories (name, description, parent_category_id) VALUES
('Vêtements Homme', 'Vêtements pour hommes', (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements')),
('Vêtements Femme', 'Vêtements pour femmes', (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements')),
('Vêtements Enfant', 'Vêtements pour enfants', (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements')),
('Chaussures', 'Chaussures pour toute la famille', (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements')),
('Accessoires Mode', 'Sacs, ceintures, bijoux', (SELECT category_id FROM ecommerce.categories WHERE name = 'Vêtements'))
ON CONFLICT (name) DO NOTHING;

-- Sous-catégories Maison & Jardin
INSERT INTO ecommerce.categories (name, description, parent_category_id) VALUES
('Meubles', 'Mobilier pour la maison', (SELECT category_id FROM ecommerce.categories WHERE name = 'Maison & Jardin')),
('Décoration', 'Articles de décoration', (SELECT category_id FROM ecommerce.categories WHERE name = 'Maison & Jardin')),
('Cuisine', 'Ustensiles et électroménager de cuisine', (SELECT category_id FROM ecommerce.categories WHERE name = 'Maison & Jardin')),
('Jardin', 'Outils et accessoires de jardinage', (SELECT category_id FROM ecommerce.categories WHERE name = 'Maison & Jardin')),
('Literie', 'Draps, couettes, oreillers', (SELECT category_id FROM ecommerce.categories WHERE name = 'Maison & Jardin'))
ON CONFLICT (name) DO NOTHING;

-- Sous-catégories Sports & Loisirs
INSERT INTO ecommerce.categories (name, description, parent_category_id) VALUES
('Fitness', 'Équipements de fitness et musculation', (SELECT category_id FROM ecommerce.categories WHERE name = 'Sports & Loisirs')),
('Sports d''équipe', 'Football, basketball, volleyball', (SELECT category_id FROM ecommerce.categories WHERE name = 'Sports & Loisirs')),
('Plein air', 'Camping, randonnée, pêche', (SELECT category_id FROM ecommerce.categories WHERE name = 'Sports & Loisirs')),
('Cyclisme', 'Vélos et accessoires', (SELECT category_id FROM ecommerce.categories WHERE name = 'Sports & Loisirs')),
('Natation', 'Maillots et accessoires de natation', (SELECT category_id FROM ecommerce.categories WHERE name = 'Sports & Loisirs'))
ON CONFLICT (name) DO NOTHING;

-- Afficher le résultat
SELECT 
    c1.category_id,
    c1.name AS categorie,
    c1.description,
    c2.name AS categorie_parente
FROM ecommerce.categories c1
LEFT JOIN ecommerce.categories c2 ON c1.parent_category_id = c2.category_id
ORDER BY c1.parent_category_id NULLS FIRST, c1.name;

-- Statistiques
SELECT 
    COUNT(*) AS total_categories,
    COUNT(CASE WHEN parent_category_id IS NULL THEN 1 END) AS categories_principales,
    COUNT(CASE WHEN parent_category_id IS NOT NULL THEN 1 END) AS sous_categories
FROM ecommerce.categories;
