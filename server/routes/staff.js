const express = require('express');
const router = express.Router();

const STAFF = [
  { id: 1, name: 'Employee One', dept: 'HR', role: 'HR Assistant', email: 'staff1@beltico.example' },
  { id: 2, name: 'Employee Two', dept: 'Finance', role: 'Payroll Clerk', email: 'staff2@beltico.example' },
  { id: 3, name: 'Employee Three', dept: 'IT', role: 'Support Tech', email: 'staff3@beltico.example' },
  { id: 4, name: 'Staff User A', dept: 'Ops', role: 'Coordinator', email: 'staff4@beltico.example' },
  { id: 5, name: 'Jane Doe', dept: 'Sales', role: 'Account Manager', email: 'jane.doe@beltico.example' },
  { id: 6, name: 'John Smith', dept: 'Sales', role: 'Account Manager', email: 'john.smith@beltico.example' },
];

router.get('/', (req, res) => {
  console.log('👥 staff list');
  res.json(STAFF);
});

router.get('/:id', (req, res) => {
  const row = STAFF.find((s) => String(s.id) === String(req.params.id));
  if (!row) return res.status(404).json({ error: 'not found' });
  res.json(row);
});

module.exports = router;
