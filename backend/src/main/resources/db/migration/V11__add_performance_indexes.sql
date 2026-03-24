-- V11: Add performance indexes for frequent read queries

-- Index on courses status for typical "getAllPublished" queries
CREATE INDEX IF NOT EXISTS idx_courses_status ON courses(status);

-- Index on enrollments course_id to quickly find all learners of a course
CREATE INDEX IF NOT EXISTS idx_enrollments_course_id ON enrollments(course_id);

-- Index on enrollments user_id to quickly find all courses a user is enrolled in
CREATE INDEX IF NOT EXISTS idx_enrollments_user_id ON enrollments(user_id);

-- Index on lesson_progress enrollment_id and lesson_id for quick progress updates
CREATE INDEX IF NOT EXISTS idx_lesson_progress_enrollment_id ON lesson_progress(enrollment_id);

-- Index on leaderboards xp_total to speed up sorting and ranking
CREATE INDEX IF NOT EXISTS idx_leaderboards_xp_total ON leaderboards(xp_total DESC);
