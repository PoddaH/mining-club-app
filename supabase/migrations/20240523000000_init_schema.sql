-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    avatar_url TEXT,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create mining_pools table (needed before mining_sessions)
CREATE TABLE IF NOT EXISTS mining_pools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    apy DECIMAL(5, 2) NOT NULL,
    difficulty DECIMAL(10, 2) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create mining_sessions table
CREATE TABLE IF NOT EXISTS mining_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    hash_rate DECIMAL(20, 8) NOT NULL DEFAULT 0,
    intensity DECIMAL(5, 2) NOT NULL DEFAULT 1.0,
    start_time TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    end_time TIMESTAMP WITH TIME ZONE,
    earnings DECIMAL(20, 8) DEFAULT 0,
    pool_id UUID REFERENCES mining_pools(id),
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create wallet_balances table
CREATE TABLE IF NOT EXISTS wallet_balances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    currency VARCHAR(10) NOT NULL,
    balance DECIMAL(20, 8) DEFAULT 0,
    earnings_24h DECIMAL(20, 8) DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, currency)
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(20) NOT NULL CHECK (type IN ('mining', 'transfer', 'withdrawal')),
    amount DECIMAL(20, 8) NOT NULL,
    currency VARCHAR(10) NOT NULL,
    status VARCHAR(20) DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_mining_sessions_user_id ON mining_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_mining_sessions_status ON mining_sessions(status);
CREATE INDEX IF NOT EXISTS idx_wallet_balances_user_id ON wallet_balances(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);

-- Set up Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE mining_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallet_balances ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Create policies (drop existing ones first to avoid errors if re-running)
DROP POLICY IF EXISTS "Users can view own profile" ON users;
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON users;
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can view own mining sessions" ON mining_sessions;
CREATE POLICY "Users can view own mining sessions" ON mining_sessions FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create own mining sessions" ON mining_sessions;
CREATE POLICY "Users can create own mining sessions" ON mining_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own mining sessions" ON mining_sessions;
CREATE POLICY "Users can update own mining sessions" ON mining_sessions FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own wallet" ON wallet_balances;
CREATE POLICY "Users can view own wallet" ON wallet_balances FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own transactions" ON transactions;
CREATE POLICY "Users can view own transactions" ON transactions FOR SELECT USING (auth.uid() = user_id);

-- Grant permissions
GRANT SELECT ON users TO anon;
GRANT ALL ON users TO authenticated;
GRANT ALL ON mining_sessions TO authenticated;
GRANT ALL ON wallet_balances TO authenticated;
GRANT ALL ON transactions TO authenticated;
GRANT SELECT ON mining_pools TO anon;
GRANT SELECT ON mining_pools TO authenticated;

-- Insert default mining pools (check if exists first)
INSERT INTO mining_pools (name, description, apy, difficulty) 
SELECT 'BTC Pool Alpha', 'High-performance Bitcoin mining pool', 8.5, 1.2
WHERE NOT EXISTS (SELECT 1 FROM mining_pools WHERE name = 'BTC Pool Alpha');

INSERT INTO mining_pools (name, description, apy, difficulty) 
SELECT 'ETH Pool Pro', 'Ethereum mining with optimized rewards', 12.3, 1.5
WHERE NOT EXISTS (SELECT 1 FROM mining_pools WHERE name = 'ETH Pool Pro');

INSERT INTO mining_pools (name, description, apy, difficulty) 
SELECT 'Multi-Coin Pool', 'Diversified cryptocurrency mining', 6.8, 1.0
WHERE NOT EXISTS (SELECT 1 FROM mining_pools WHERE name = 'Multi-Coin Pool');

INSERT INTO mining_pools (name, description, apy, difficulty) 
SELECT 'Premium Pool', 'Exclusive high-yield mining pool', 15.2, 2.0
WHERE NOT EXISTS (SELECT 1 FROM mining_pools WHERE name = 'Premium Pool');
