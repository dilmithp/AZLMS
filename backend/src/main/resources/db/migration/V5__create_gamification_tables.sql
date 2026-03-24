CREATE TABLE levels (
    level_id BIGSERIAL PRIMARY KEY,
    level_number INT NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    xp_threshold BIGINT NOT NULL,
    badge_icon_url VARCHAR(255),
    perks JSONB
);

CREATE TABLE badges (
    badge_id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    icon_url VARCHAR(255),
    badge_type VARCHAR(50) NOT NULL,
    criteria JSONB
);

CREATE TABLE user_badges (
    user_badge_id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id),
    badge_id BIGINT NOT NULL REFERENCES badges(badge_id),
    awarded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    awarded_reason VARCHAR(255)
);

CREATE TABLE xp_transactions (
    xp_id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id),
    amount INT NOT NULL,
    source_type VARCHAR(50) NOT NULL,
    source_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE leaderboards (
    leaderboard_id BIGSERIAL PRIMARY KEY,
    scope_type VARCHAR(50) NOT NULL,
    scope_id VARCHAR(255),
    period VARCHAR(50) NOT NULL,
    user_id UUID NOT NULL REFERENCES users(user_id),
    user_rank INT,
    xp_total BIGINT,
    updated_at TIMESTAMP
);

CREATE TABLE challenges (
    challenge_id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_date TIMESTAMP,
    end_date TIMESTAMP,
    goal_type VARCHAR(255),
    goal_value INT,
    xp_reward INT,
    badge_reward_id BIGINT REFERENCES badges(badge_id),
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE user_challenges (
    user_challenge_id BIGSERIAL PRIMARY KEY,
    challenge_id BIGINT NOT NULL REFERENCES challenges(challenge_id),
    user_id UUID NOT NULL REFERENCES users(user_id),
    progress INT DEFAULT 0,
    completed_at TIMESTAMP
);

CREATE TABLE reward_items (
    reward_id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    xp_cost INT NOT NULL,
    stock INT,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE reward_redemptions (
    redemption_id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id),
    reward_id BIGINT NOT NULL REFERENCES reward_items(reward_id),
    xp_spent INT NOT NULL,
    redeemed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) NOT NULL
);
