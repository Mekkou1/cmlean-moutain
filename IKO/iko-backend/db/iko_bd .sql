-- phpMyAdmin SQL Dump
-- version 5.1.2
-- https://www.phpmyadmin.net/
--
-- Hôte : localhost:3306
-- Généré le : mer. 08 oct. 2025 à 12:35
-- Version du serveur : 5.7.24
-- Version de PHP : 8.3.1

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `iko_bd`
--

-- --------------------------------------------------------

--
-- Structure de la table `cart_items`
--

CREATE TABLE `cart_items` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Structure de la table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `categories`
--

INSERT INTO `categories` (`id`, `name`) VALUES
(1, 'Nectar bouteille 33'),
(2, 'Nectar bidon 5L'),
(3, 'Pur jus bouteille 33'),
(4, 'Pur jus bidon 5L'),
(5, 'Jus bouteille 33'),
(6, 'Jus bidon 5L'),
(7, 'Cocktail bouteille 33'),
(8, 'Cocktail bidon 5L');

-- --------------------------------------------------------

--
-- Structure de la table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `status` enum('en attente','confirmée','expédiée','livrée','annulée') DEFAULT 'en attente',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `name` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `address` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `total_price`, `status`, `created_at`, `name`, `phone`, `address`) VALUES
(1, 2, '36000.00', 'confirmée', '2025-10-01 16:36:21', 'Achi', '0500028324', 'Yopougon maroc'),
(2, 3, '16800.00', 'en attente', '2025-10-01 20:25:41', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(3, 3, '16800.00', 'livrée', '2025-10-01 20:26:14', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(4, 3, '50400.00', 'en attente', '2025-10-01 21:02:51', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(5, 2, '50400.00', 'livrée', '2025-10-02 12:03:42', 'Achi', '0500028324', 'Yopougon maroc'),
(6, 2, '67200.00', 'livrée', '2025-10-02 12:27:12', 'Achi', '0500028324', 'Yopougon maroc'),
(7, 2, '33600.00', 'livrée', '2025-10-02 12:31:52', 'Achi', '0500028324', 'Yopougon maroc'),
(8, 2, '8400.00', 'livrée', '2025-10-02 12:36:51', 'Achi', '0500028324', 'Yopougon maroc'),
(9, 2, '8400.00', 'en attente', '2025-10-02 12:41:00', 'Achi', '0500028324', 'Yopougon maroc'),
(10, 3, '8000.00', 'en attente', '2025-10-02 13:55:10', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(11, 3, '8000.00', 'en attente', '2025-10-02 14:03:17', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(12, 3, '8000.00', 'en attente', '2025-10-02 14:07:42', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(13, 3, '8000.00', 'confirmée', '2025-10-02 14:07:48', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(14, 3, '8400.00', 'en attente', '2025-10-02 15:20:18', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(15, 3, '8400.00', 'en attente', '2025-10-02 15:33:29', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(16, 3, '8400.00', 'en attente', '2025-10-02 15:38:20', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(17, 3, '16800.00', 'en attente', '2025-10-02 15:41:09', 'Achi', '0500028324', 'Yopougon maroc'),
(18, 3, '16800.00', 'en attente', '2025-10-02 15:47:26', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(19, 3, '33600.00', 'en attente', '2025-10-02 16:01:31', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(20, 3, '33600.00', 'confirmée', '2025-10-02 16:05:59', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(21, 3, '33600.00', 'en attente', '2025-10-02 16:06:44', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(23, 2, '33600.00', 'confirmée', '2025-10-03 15:59:50', 'Achi', '0500028324', 'Yopougon maroc'),
(24, 3, '16800.00', 'en attente', '2025-10-03 20:28:17', 'Mekingbin Franck KOUADIO', '0500028324', 'Yopougon maroc'),
(25, 3, '50400.00', 'confirmée', '2025-10-03 20:37:24', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito'),
(26, 3, '16800.00', 'confirmée', '2025-10-03 20:55:39', 'Mekingbin Franck KOUADIO', '0707886330', 'Yopougon Azito');

-- --------------------------------------------------------

--
-- Structure de la table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) DEFAULT '1',
  `price` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `quantity`, `price`) VALUES
(1, 1, 1, 3, '12000.00'),
(2, 2, 1, 1, '16800.00'),
(3, 3, 1, 1, '16800.00'),
(4, 4, 1, 3, '16800.00'),
(5, 5, 1, 1, '16800.00'),
(6, 5, 2, 1, '8400.00'),
(7, 5, 5, 1, '8400.00'),
(8, 5, 4, 1, '16800.00'),
(9, 6, 1, 2, '16800.00'),
(10, 6, 4, 2, '16800.00'),
(11, 7, 4, 2, '16800.00'),
(12, 8, 2, 1, '8400.00'),
(13, 9, 2, 1, '8400.00'),
(14, 10, 3, 1, '8000.00'),
(15, 11, 3, 1, '8000.00'),
(16, 12, 3, 1, '8000.00'),
(17, 13, 3, 1, '8000.00'),
(18, 14, 2, 1, '8400.00'),
(19, 15, 2, 1, '8400.00'),
(20, 16, 2, 1, '8400.00'),
(21, 17, 2, 2, '8400.00'),
(22, 18, 2, 2, '8400.00'),
(23, 19, 2, 4, '8400.00'),
(24, 20, 2, 4, '8400.00'),
(25, 21, 2, 4, '8400.00'),
(27, 23, 1, 2, '16800.00'),
(28, 24, 1, 1, '16800.00'),
(29, 25, 2, 4, '8400.00'),
(30, 25, 5, 2, '8400.00'),
(31, 26, 1, 1, '16800.00');

-- --------------------------------------------------------

--
-- Structure de la table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `payment_method` varchar(50) NOT NULL,
  `payment_id` varchar(100) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `status` enum('pending','completed','failed','cancelled') NOT NULL DEFAULT 'pending',
  `transaction_details` text,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `gateway` varchar(50) DEFAULT 'flutterwave',
  `transaction_id` varchar(100) DEFAULT NULL,
  `reference` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Structure de la table `payment_methods`
--

CREATE TABLE `payment_methods` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `payment_methods`
--

INSERT INTO `payment_methods` (`id`, `name`, `description`, `created_at`, `updated_at`) VALUES
(1, 'orange', 'Orange Money', '2025-10-02 12:12:08', '2025-10-02 12:12:08'),
(2, 'mtn', 'MTN Mobile Money', '2025-10-02 12:12:08', '2025-10-02 12:12:08'),
(3, 'wave', 'Wave', '2025-10-02 12:12:08', '2025-10-02 12:12:08'),
(4, 'visa', 'Visa Card', '2025-10-02 12:12:08', '2025-10-02 12:12:08'),
(5, 'cod', 'Payer à la livraison', '2025-10-02 12:51:29', '2025-10-02 12:51:29');

-- --------------------------------------------------------

--
-- Structure de la table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text,
  `price` decimal(10,2) NOT NULL,
  `stock` int(11) DEFAULT '0',
  `image_url` varchar(255) DEFAULT NULL,
  `category_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `products`
--

INSERT INTO `products` (`id`, `name`, `description`, `price`, `stock`, `image_url`, `category_id`, `created_at`) VALUES
(1, 'Nectar Passion33 (Pack24)', 'Nectar description', '16800.00', 10, '/uploads/1759405561178-1759340311151-nectar-passion.jpg', 1, '2025-10-01 14:59:07'),
(2, 'Nectar Passion33 (Pack12)', 'Nectar passio description', '8400.00', 10, '/uploads/1759342781063-1759340311151-nectar-passion.jpg', 1, '2025-10-01 18:19:41'),
(3, 'Nectar Passion bidon', 'Nectar passion description', '8000.00', 10, NULL, 2, '2025-10-01 18:23:19'),
(4, 'Pur jus ananas 33 (Pack24)', '', '16800.00', 10, '/uploads/1759492846480-Anana-btl24.png', 3, '2025-10-01 18:24:42'),
(5, 'Pur jus ananas 33 (Pack12)', '', '8400.00', 10, '/uploads/1759490503241-Ananas-blt.png', 3, '2025-10-01 20:22:25'),
(6, 'Pur jus ananas bidon', '', '8000.00', 10, NULL, 4, '2025-10-01 20:44:05');

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`) VALUES
(2, 'Achi', 'Cuisinier@gmail.com', '$2b$12$o6/TZ/nAGbbJ5juT8/PAFewVtstzZp5bjqcGZ5qiVdNWYTNksyL0C', 'user', '2025-10-01 14:02:16'),
(3, 'Mekingbin Franck KOUADIO', 'bloguerfranck@gmail.com', '$2b$12$NPgXBh951sX6gc2t.JZaiOZ69mObRgQyAurxhWf1YfU46DUagTKrK', 'admin', '2025-10-01 14:37:15'),
(4, 'Ange Honorine Pascale ', 'Angiek@iko.com', '$2b$12$oldXtnRkmjZy/Jmf8lXJw.LazqQ3C87mWnumZ4aPq8wR137jNMb5e', 'admin', '2025-10-01 19:49:11');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `cart_items`
--
ALTER TABLE `cart_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Index pour la table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Index pour la table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Index pour la table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `payment_id` (`payment_id`),
  ADD KEY `idx_payment_order` (`order_id`),
  ADD KEY `idx_payment_status` (`status`);

--
-- Index pour la table `payment_methods`
--
ALTER TABLE `payment_methods`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Index pour la table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `cart_items`
--
ALTER TABLE `cart_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT pour la table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT pour la table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT pour la table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `payment_methods`
--
ALTER TABLE `payment_methods`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `cart_items`
--
ALTER TABLE `cart_items`
  ADD CONSTRAINT `cart_items_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cart_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
