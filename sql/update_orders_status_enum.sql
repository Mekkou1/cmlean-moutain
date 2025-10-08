ALTER TABLE orders MODIFY COLUMN status ENUM('en attente', 'confirmée', 'expédiée', 'livrée', 'annulée') DEFAULT 'en attente';
