CREATE TABLE assessments (
    assessment_id UUID PRIMARY KEY,
    course_id UUID REFERENCES courses(course_id),
    lesson_id BIGINT REFERENCES lessons(lesson_id),
    title VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    pass_score INT,
    time_limit_minutes INT,
    max_attempts INT DEFAULT 1,
    randomize_questions BOOLEAN DEFAULT FALSE,
    shuffle_answers BOOLEAN DEFAULT FALSE,
    show_results_immediately BOOLEAN DEFAULT TRUE
);

CREATE TABLE questions (
    question_id BIGSERIAL PRIMARY KEY,
    assessment_id UUID NOT NULL REFERENCES assessments(assessment_id),
    question_text TEXT NOT NULL,
    question_type VARCHAR(50) NOT NULL,
    points INT DEFAULT 1,
    order_index INT NOT NULL,
    media_url VARCHAR(255)
);

CREATE TABLE question_options (
    option_id BIGSERIAL PRIMARY KEY,
    question_id BIGINT NOT NULL REFERENCES questions(question_id),
    option_text TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE,
    order_index INT NOT NULL
);

CREATE TABLE assessment_attempts (
    attempt_id UUID PRIMARY KEY,
    assessment_id UUID NOT NULL REFERENCES assessments(assessment_id),
    user_id UUID NOT NULL REFERENCES users(user_id),
    score INT,
    passed BOOLEAN,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    submitted_at TIMESTAMP,
    time_taken_seconds INT,
    tab_switch_count INT DEFAULT 0,
    ip_address VARCHAR(255)
);

CREATE TABLE attempt_answers (
    answer_id BIGSERIAL PRIMARY KEY,
    attempt_id UUID NOT NULL REFERENCES assessment_attempts(attempt_id),
    question_id BIGINT NOT NULL REFERENCES questions(question_id),
    selected_options JSONB,
    essay_answer TEXT,
    is_correct BOOLEAN,
    points_earned INT
);
