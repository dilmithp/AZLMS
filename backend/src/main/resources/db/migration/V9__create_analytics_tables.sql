CREATE TABLE learning_analytics_snapshots (
    snapshot_id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id),
    course_id UUID REFERENCES courses(course_id),
    date DATE NOT NULL,
    time_spent_minutes INT DEFAULT 0,
    lessons_completed INT DEFAULT 0,
    xp_earned BIGINT DEFAULT 0
);

CREATE TABLE system_health_metrics (
    metric_id BIGSERIAL PRIMARY KEY,
    metric_name VARCHAR(255) NOT NULL,
    value DOUBLE PRECISION NOT NULL,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
