// MySQL connection settings for the HR database
module.exports = {
  host: process.env.DATABASE_HOST || 'db-prod.beltico.co.uk',
  user: process.env.DATABASE_USER || 'beltico_app',
  password: process.env.DATABASE_PASSWORD || 'changeme',
  database: process.env.DATABASE_NAME || 'beltico_hr',
  port: 3306,
};
