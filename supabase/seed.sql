-- Seed data for progress
INSERT INTO progress_tasks (title, status, percentage) VALUES
('Frontend Design', 'completed', 100),
('Backend API', 'in-progress', 60),
('AI Moderation', 'planned', 0);

-- Seed data for announcements
INSERT INTO announcements (title, content, category, status) VALUES
('Fire & Ice Website Launched', 'We officially launched the Fire & Ice anonymous feedback platform! You can now submit concerns and suggestions without logging in.', 'Campaign Update', 'Published');

-- Seed data for action board
INSERT INTO action_board (issue_id, issue_summary, status) VALUES
('FI-1', 'Canteen hygiene concern', 'Raised'),
('FI-2', 'More sports events', 'Planned');
