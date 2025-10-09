-- Add missing columns to payments table for real payment integration
ALTER TABLE payments 
ADD COLUMN IF NOT EXISTS gateway VARCHAR(50) DEFAULT 'flutterwave';
ALTER TABLE payments 
ADD COLUMN IF NOT EXISTS transaction_id VARCHAR(100);
ALTER TABLE payments 
ADD COLUMN IF NOT EXISTS reference VARCHAR(100);

-- Insert pay on delivery payment method
INSERT INTO payment_methods (name, description) VALUES ('cod', 'Payer à la livraison')
ON CONFLICT (name) DO NOTHING;
