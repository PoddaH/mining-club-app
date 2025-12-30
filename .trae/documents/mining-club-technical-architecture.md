## 1. Architecture Design

```mermaid
graph TD
    A[Mobile App - iOS/Android] --> B[React Native Frontend]
    C[Admin Panel - Web] --> D[React Web Frontend]
    B --> E[Expo SDK]
    D --> F[React Router]
    E --> G[Supabase Client]
    F --> G
    G --> H[Supabase Auth]
    G --> I[Supabase Database]
    G --> J[Supabase Realtime]
    G --> K[Supabase Storage]

    subgraph "Frontend Layer"
        B
        D
    end

    subgraph "Supabase Backend Services"
        H
        I
        J
        K
    end
```

## 2. Technology Description

- **Mobile Frontend**: React Native@0.72 + NativeWind@2.0 + Expo@49
- **Web Frontend**: React@18 + TailwindCSS@3 + Vite@4
- **Initialization Tool**: create-expo-app for mobile, vite-init for admin
- **Backend**: Supabase (Auth, PostgreSQL, Realtime, Storage)
- **State Management**: React Context + Zustand for complex state
- **Animations**: React Native Reanimated@3 + Lottie for complex animations

## 3. Route Definitions

### Mobile App Routes
| Route | Purpose |
|-------|---------|
| / | Dashboard - Main mining overview screen |
| /wallet | Wallet - Portfolio and transaction management |
| /mining-control | Mining Control - Hash rate and pool configuration |
| /settings | Settings - User preferences and profile management |
| /auth/login | Login - User authentication screen |
| /auth/register | Register - New user registration |

### Admin Panel Routes
| Route | Purpose |
|-------|---------|
| /admin | Admin Dashboard - Platform overview and analytics |
| /admin/users | User Management - User accounts and activity monitoring |
| /admin/system | System Control - Global settings and parameters |
| /admin/analytics | Analytics - Detailed platform metrics and reports |
| /admin/content | Content Management - App content and announcements |

## 4. API Definitions

### 4.1 Authentication APIs
```
POST /auth/v1/token
```
Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| email | string | true | User email address |
| password | string | true | User password |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| access_token | string | JWT access token |
| refresh_token | string | JWT refresh token |
| user | object | User profile data |

### 4.2 Mining APIs
```
GET /rest/v1/mining-sessions
```
Request Headers:
```
Authorization: Bearer {access_token}
```

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| sessions | array | Array of mining session objects |
| current_hash_rate | number | Current mining hash rate |
| total_earnings | number | Total mining earnings |

### 4.3 Wallet APIs
```
GET /rest/v1/wallet-balance
```
Request Headers:
```
Authorization: Bearer {access_token}
```

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| balance | number | Total wallet balance |
| currencies | array | Array of currency balances |
| transactions | array | Recent transaction history |

## 5. Server Architecture Diagram

```mermaid
graph TD
    A[Mobile App] --> B[Supabase Auth Layer]
    C[Admin Panel] --> B
    B --> D[Database Policies]
    D --> E[PostgreSQL Database]
    D --> F[Realtime Subscriptions]
    D --> G[Storage Buckets]

    subgraph "Supabase Backend"
        B
        D
        E
        F
        G
    end
```

## 6. Data Model

### 6.1 Data Model Definition
```mermaid
erDiagram
    USERS ||--o{ MINING_SESSIONS : has
    USERS ||--o{ WALLET_BALANCES : has
    USERS ||--o{ TRANSACTIONS : makes
    MINING_SESSIONS ||--o{ MINING_POOLS : uses

    USERS {
        uuid id PK
        string email UK
        string password_hash
        string name
        string avatar_url
        string role
        timestamp created_at
        timestamp updated_at
    }
    
    MINING_SESSIONS {
        uuid id PK
        uuid user_id FK
        number hash_rate
        number intensity
        timestamp start_time
        timestamp end_time
        number earnings
        string pool_id FK
        string status
    }
    
    WALLET_BALANCES {
        uuid id PK
        uuid user_id FK
        string currency
        number balance
        number earnings_24h
        timestamp updated_at
    }
    
    TRANSACTIONS {
        uuid id PK
        uuid user_id FK
        string type
        number amount
        string currency
        string status
        timestamp created_at
    }
    
    MINING_POOLS {
        uuid id PK
        string name
        string description
        number apy
        number difficulty
        boolean is_active
    }
```

### 6.2 Data Definition Language

Users Table
```sql
-- Create users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    avatar_url TEXT,
    role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create mining_sessions table
CREATE TABLE mining_sessions (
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
CREATE TABLE wallet_balances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    currency VARCHAR(10) NOT NULL,
    balance DECIMAL(20, 8) DEFAULT 0,
    earnings_24h DECIMAL(20, 8) DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, currency)
);

-- Create transactions table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(20) NOT NULL CHECK (type IN ('mining', 'transfer', 'withdrawal')),
    amount DECIMAL(20, 8) NOT NULL,
    currency VARCHAR(10) NOT NULL,
    status VARCHAR(20) DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create mining_pools table
CREATE TABLE mining_pools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    apy DECIMAL(5, 2) NOT NULL,
    difficulty DECIMAL(10, 2) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for performance
CREATE INDEX idx_mining_sessions_user_id ON mining_sessions(user_id);
CREATE INDEX idx_mining_sessions_status ON mining_sessions(status);
CREATE INDEX idx_wallet_balances_user_id ON wallet_balances(user_id);
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_created_at ON transactions(created_at DESC);

-- Set up Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE mining_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallet_balances ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can view own mining sessions" ON mining_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create own mining sessions" ON mining_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own mining sessions" ON mining_sessions FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can view own wallet" ON wallet_balances FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view own transactions" ON transactions FOR SELECT USING (auth.uid() = user_id);

-- Grant permissions
GRANT SELECT ON users TO anon;
GRANT ALL ON users TO authenticated;
GRANT ALL ON mining_sessions TO authenticated;
GRANT ALL ON wallet_balances TO authenticated;
GRANT ALL ON transactions TO authenticated;
GRANT SELECT ON mining_pools TO anon;

-- Insert default mining pools
INSERT INTO mining_pools (name, description, apy, difficulty) VALUES
('BTC Pool Alpha', 'High-performance Bitcoin mining pool', 8.5, 1.2),
('ETH Pool Pro', 'Ethereum mining with optimized rewards', 12.3, 1.5),
('Multi-Coin Pool', 'Diversified cryptocurrency mining', 6.8, 1.0),
('Premium Pool', 'Exclusive high-yield mining pool', 15.2, 2.0);
```