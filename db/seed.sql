-- obviously fake seed data
INSERT INTO employees (full_name, email, department, role_title, start_date) VALUES
('Employee One', 'staff1@beltico.example', 'HR', 'HR Assistant', '2022-03-01'),
('Employee Two', 'staff2@beltico.example', 'Finance', 'Payroll Clerk', '2021-07-12'),
('Employee Three', 'staff3@beltico.example', 'IT', 'Support Tech', '2023-01-09'),
('Staff User A', 'staff4@beltico.example', 'Ops', 'Coordinator', '2020-11-02'),
('Jane Doe', 'jane.doe@beltico.example', 'Sales', 'Account Manager', '2019-05-20'),
('John Smith', 'john.smith@beltico.example', 'Sales', 'Account Manager', '2018-09-14');

INSERT INTO users (email, password_hash, role) VALUES
('admin@beltico.example', 'plaintext-not-even-hashed', 'admin'),
('staff1@beltico.example', 'password123', 'staff');
