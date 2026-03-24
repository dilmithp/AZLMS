CREATE TABLE posts (
    post_id UUID PRIMARY KEY,
    author_id UUID NOT NULL REFERENCES users(user_id),
    post_type VARCHAR(50) NOT NULL,
    content TEXT NOT NULL,
    media_urls JSONB,
    course_id UUID REFERENCES courses(course_id),
    upvotes INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE comments (
    comment_id BIGSERIAL PRIMARY KEY,
    post_id UUID NOT NULL REFERENCES posts(post_id),
    author_id UUID NOT NULL REFERENCES users(user_id),
    content TEXT NOT NULL,
    parent_comment_id BIGINT REFERENCES comments(comment_id),
    upvotes INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE reactions (
    reaction_id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(user_id),
    target_type VARCHAR(50) NOT NULL,
    target_id VARCHAR(255) NOT NULL,
    reaction_type VARCHAR(50) NOT NULL
);

CREATE TABLE mentions (
    mention_id BIGSERIAL PRIMARY KEY,
    target_type VARCHAR(50),
    target_id VARCHAR(255),
    mentioned_user_id UUID NOT NULL REFERENCES users(user_id)
);
