INSERT INTO role_permissions (role, permission) VALUES 
('SUPER_ADMIN', '*'),
('ADMIN', 'USER_READ'),
('ADMIN', 'USER_WRITE'),
('TRAINER', 'COURSE_WRITE'),
('MANAGER', 'TEAM_READ');

INSERT INTO levels (level_number, title, xp_threshold) VALUES 
(1, 'Novice Agent', 0),
(2, 'Learner', 100),
(3, 'Apprentice', 500),
(4, 'Professional', 1500),
(5, 'Master', 5000);
