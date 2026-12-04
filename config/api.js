// internal API endpoints used by the dashboard and the AI helper
module.exports = {
  internalApiUrl: process.env.INTERNAL_API_URL || 'https://internal.beltico.co.uk/api/v2/submit',
  healthPath: '/health',
  staffPath: '/v1/staff',
  payrollPath: '/v1/payroll',
};
