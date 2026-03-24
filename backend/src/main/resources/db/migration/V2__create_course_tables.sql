CREATE TABLE programs (
    program_id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    thumbnail_url VARCHAR(255),
    status VARCHAR(50) NOT NULL,
    created_by UUID REFERENCES users(user_id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
    course_id UUID PRIMARY KEY,
    program_id UUID REFERENCES programs(program_id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    thumbnail_url VARCHAR(255),
    duration_minutes INT,
    difficulty VARCHAR(50),
    status VARCHAR(50) NOT NULL,
    version INT DEFAULT 1,
    created_by UUID REFERENCES users(user_id),
    published_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE modules (
    module_id BIGSERIAL PRIMARY KEY,
    course_id UUID NOT NULL REFERENCES courses(course_id),
    title VARCHAR(255) NOT NULL,
    order_index INT NOT NULL,
    is_mandatory BOOLEAN DEFAULT TRUE
);

CREATE TABLE lessons (
    lesson_id BIGSERIAL PRIMARY KEY,
    module_id BIGINT NOT NULL REFERENCES modules(module_id),
    title VARCHAR(255) NOT NULL,
    content_type VARCHAR(50) NOT NULL,
    content_url VARCHAR(1000),
    duration_seconds INT,
    order_index INT NOT NULL,
    xp_reward INT DEFAULT 10
);

CREATE TABLE content_versions (
    version_id BIGSERIAL PRIMARY KEY,
    lesson_id BIGINT NOT NULL REFERENCES lessons(lesson_id),
    version_number INT NOT NULL,
    content_url VARCHAR(1000),
    change_notes TEXT,
    created_by UUID REFERENCES users(user_id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tags (
    tag_id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE course_tags (
    course_tag_id BIGSERIAL PRIMARY KEY,
    course_id UUID NOT NULL REFERENCES courses(course_id),
    tag_id BIGINT NOT NULL REFERENCES tags(tag_id)
);
