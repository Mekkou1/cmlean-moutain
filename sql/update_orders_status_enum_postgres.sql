-- Update orders status enum for PostgreSQL
ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_status_check;
ALTER TABLE orders ADD CONSTRAINT orders_status_check CHECK (status IN ('en attente', 'confirmée', 'expédiée', 'livrée', 'annulée'));
