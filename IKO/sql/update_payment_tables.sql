-- Add missing columns to payments table for real payment integration
ALTER TABLE payments 
ADD COLUMN gateway VARCHAR(50) DEFAULT 'flutterwave',
ADD COLUMN transaction_id VARCHAR(100),
ADD COLUMN reference VARCHAR(100);

-- Insert pay on delivery payment method
INSERT INTO payment_methods (name, description) VALUES ('cod', 'Payer à la livraison');
