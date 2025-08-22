
INSERT INTO users (email, name, role, department, experience_level, is_active) VALUES
('john.doe@company.com', 'John Doe', 'EMPLOYEE', 'Engineering', 'Mid Level', true),
('jane.smith@company.com', 'Jane Smith', 'EMPLOYEE', 'Marketing', 'Senior Level', true),
('mike.wilson@company.com', 'Mike Wilson', 'MANAGER', 'Engineering', 'Senior Level', true),
('sarah.johnson@company.com', 'Sarah Johnson', 'HR', 'Human Resources', 'Senior Level', true),
('david.brown@company.com', 'David Brown', 'EMPLOYEE', 'Sales', 'Entry Level', true),
('lisa.garcia@company.com', 'Lisa Garcia', 'EMPLOYEE', 'Design', 'Mid Level', true),
('robert.taylor@company.com', 'Robert Taylor', 'MANAGER', 'Product', 'Senior Level', true),
('emily.davis@company.com', 'Emily Davis', 'EMPLOYEE', 'Operations', 'Mid Level', true)
ON CONFLICT (email) DO NOTHING;

INSERT INTO user_skills (user_id, skill) VALUES
(1, 'JavaScript'), (1, 'React'), (1, 'Node.js'), (1, 'Python'),
(2, 'Digital Marketing'), (2, 'SEO'), (2, 'Content Marketing'), (2, 'Analytics'),
(3, 'Project Management'), (3, 'Team Leadership'), (3, 'Agile'), (3, 'Java'),
(4, 'Recruitment'), (4, 'Employee Relations'), (4, 'HR Policies'), (4, 'Communication'),
(5, 'Sales Strategy'), (5, 'CRM'), (5, 'Salesforce'), (5, 'Communication'),
(6, 'UI/UX Design'), (6, 'Figma'), (6, 'Adobe Creative Suite'), (6, 'Graphic Design'),
(7, 'Product Management'), (7, 'Strategy'), (7, 'Analytics'), (7, 'Leadership'),
(8, 'Data Analysis'), (8, 'Excel'), (8, 'SQL'), (8, 'Process Improvement');

INSERT INTO jobs (title, department, location, job_type, experience_level, salary_range, description, requirements, benefits, posted_date, deadline, posted_by, applications_count) VALUES
('Senior Software Engineer', 'Engineering', 'San Francisco', 'Full-time', 'Senior Level', '$120,000 - $160,000', 
'Lead development of scalable web applications using modern technologies. Work with cross-functional teams to deliver high-quality software solutions.', 
'5+ years experience in full-stack development, strong problem-solving skills, experience with cloud platforms', 
'Health insurance, 401k, flexible PTO, remote work options', 
'2025-08-18', '2025-09-15', 'sarah.johnson@company.com', 24),

('Product Marketing Manager', 'Marketing', 'Remote', 'Full-time', 'Mid Level', '$80,000 - $110,000', 
'Drive product marketing strategy and go-to-market initiatives. Collaborate with product and sales teams to accelerate growth.', 
'3+ years in product marketing, strong analytical skills, experience with marketing automation', 
'Health insurance, stock options, learning budget', 
'2025-08-19', '2025-09-20', 'sarah.johnson@company.com', 18),

('Sales Development Representative', 'Sales', 'New York', 'Full-time', 'Entry Level', '$50,000 - $70,000', 
'Generate leads and qualify prospects for the sales team. Be the first point of contact for potential customers.', 
'Bachelor''s degree, excellent communication skills, hunger to learn and grow', 
'Base salary plus commission, career development program', 
'2025-08-20', '2025-09-25', 'sarah.johnson@company.com', 45),

('UX/UI Designer', 'Design', 'Austin', 'Full-time', 'Mid Level', '$75,000 - $95,000', 
'Design intuitive user experiences for web and mobile applications. Collaborate with product and engineering teams.', 
'3+ years design experience, strong portfolio, user-centered design approach', 
'Creative environment, design conference budget, flexible hours', 
'2025-08-17', '2025-09-10', 'sarah.johnson@company.com', 31),

('Data Analyst', 'Operations', 'Chicago', 'Full-time', 'Entry Level', '$60,000 - $80,000', 
'Analyze business data to provide insights and recommendations. Support decision-making across the organization.', 
'Strong analytical skills, proficiency in SQL and Excel, attention to detail', 
'Professional development, mentorship program, hybrid work', 
'2025-08-21', '2025-09-30', 'sarah.johnson@company.com', 12),

('Frontend Developer', 'Engineering', 'Remote', 'Full-time', 'Mid Level', '$90,000 - $120,000', 
'Build responsive and performant user interfaces using React and modern frontend technologies.', 
'3+ years frontend experience, React expertise, responsive design skills', 
'Remote-first culture, equipment stipend, professional development', 
'2025-08-16', '2025-09-08', 'mike.wilson@company.com', 38),

('Content Marketing Specialist', 'Marketing', 'Los Angeles', 'Full-time', 'Entry Level', '$55,000 - $75,000', 
'Create engaging content across multiple channels to drive brand awareness and lead generation.', 
'2+ years content creation experience, excellent writing skills, SEO knowledge', 
'Creative team environment, content tools access, growth opportunities', 
'2025-08-22', '2025-10-01', 'sarah.johnson@company.com', 22),

('DevOps Engineer', 'Engineering', 'Seattle', 'Full-time', 'Senior Level', '$110,000 - $150,000', 
'Build and maintain CI/CD pipelines, manage cloud infrastructure, ensure system reliability.', 
'5+ years DevOps experience, AWS/Azure expertise, automation mindset', 
'Stock options, unlimited PTO, conference budget', 
'2025-08-15', '2025-09-05', 'mike.wilson@company.com', 16),

('Customer Success Manager', 'Customer Success', 'Boston', 'Full-time', 'Mid Level', '$70,000 - $90,000', 
'Ensure customer satisfaction and drive adoption of our products. Build long-term relationships.', 
'3+ years customer-facing experience, strong communication, problem-solving skills', 
'Customer success tools, team events, career advancement', 
'2025-08-23', '2025-10-05', 'sarah.johnson@company.com', 28),

('Machine Learning Engineer', 'Engineering', 'San Francisco', 'Full-time', 'Senior Level', '$130,000 - $170,000', 
'Develop and deploy machine learning models to solve complex business problems.', 
'PhD or 5+ years ML experience, Python/TensorFlow expertise, statistics background', 
'Cutting-edge projects, research time, top-tier benefits', 
'2025-08-14', '2025-09-01', 'mike.wilson@company.com', 33);

INSERT INTO job_skills (job_id, skill) VALUES
(1, 'JavaScript'), (1, 'React'), (1, 'Node.js'), (1, 'AWS'),
(2, 'Digital Marketing'), (2, 'Content Marketing'), (2, 'Data Analysis'),
(3, 'Sales Strategy'), (3, 'CRM'), (3, 'Communication'),
(4, 'UI/UX Design'), (4, 'Figma'), (4, 'Adobe Creative Suite'),
(5, 'Data Analysis'), (5, 'SQL'), (5, 'Excel'), (5, 'Tableau'),
(6, 'JavaScript'), (6, 'React'), (6, 'CSS'), (6, 'HTML'),
(7, 'Content Marketing'), (7, 'SEO'), (7, 'Writing'), (7, 'Analytics'),
(8, 'DevOps'), (8, 'AWS'), (8, 'Docker'), (8, 'Kubernetes'),
(9, 'Customer Success'), (9, 'Communication'), (9, 'CRM'), (9, 'Project Management'),
(10, 'Machine Learning'), (10, 'Python'), (10, 'TensorFlow'), (10, 'Statistics');

INSERT INTO applications (job_id, user_id, status, applied_date) VALUES
(1, 1, 'INTERVIEW_SCHEDULED', '2025-08-19 10:30:00'),
(2, 2, 'UNDER_REVIEW', '2025-08-20 14:15:00'),
(3, 5, 'APPLIED', '2025-08-21 09:45:00'),
(4, 6, 'INTERVIEW_COMPLETED', '2025-08-18 16:20:00'),
(5, 8, 'APPLIED', '2025-08-22 11:10:00'),
(6, 1, 'UNDER_REVIEW', '2025-08-17 13:30:00'),
(7, 2, 'APPLIED', '2025-08-23 08:45:00');

COMMIT;