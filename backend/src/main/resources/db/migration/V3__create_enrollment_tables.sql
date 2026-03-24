CREATE TABLE enrollments (
    enrollment_id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id),
    course_id UUID NOT NULL REFERENCES courses(course_id),
    enrolled_by UUID REFERENCES users(user_id),
    enrollment_type VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL,
    progress_percentage DECIMAL(5,2) DEFAULT 0.00,
    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP,
    deadline TIMESTAMP
);

CREATE TABLE lesson_progress (
    progress_id BIGSERIAL PRIMARY KEY,
    enrollment_id UUID NOT NULL REFERENCES enrollments(enrollment_id),
    lesson_id BIGINT NOT NULL REFERENCES lessons(lesson_id),
    status VARCHAR(50) NOT NULL,
    time_spent_seconds INT DEFAULT 0,
    last_accessed TIMESTAMP,
    bookmark_position VARCHAR(255)
);

CREATE TABLE learning_paths (
    path_id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id),
    course_sequence JSONB,
    adaptive_rules JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
