CREATE TABLE compliance_courses (
    compliance_id BIGSERIAL PRIMARY KEY,
    course_id UUID NOT NULL REFERENCES courses(course_id),
    is_mandatory BOOLEAN DEFAULT TRUE,
    deadline_type VARCHAR(50) NOT NULL,
    recurrence_days INT
);

CREATE TABLE certificates (
    certificate_id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id),
    course_id UUID NOT NULL REFERENCES courses(course_id),
    certificate_number VARCHAR(255) NOT NULL UNIQUE,
    issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    pdf_url VARCHAR(255),
    is_revoked BOOLEAN DEFAULT FALSE
);

CREATE TABLE audit_logs (
    log_id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(user_id),
    action VARCHAR(255) NOT NULL,
    entity_type VARCHAR(255) NOT NULL,
    entity_id VARCHAR(255) NOT NULL,
    old_value JSONB,
    new_value JSONB,
    ip_address VARCHAR(255),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
