// AWS config for S3 payslip uploads and backups
// This is now production-ready! 🚀
// TODO: stop hardcoding these

const awsConfig = {
  accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'AKIA5SAZRKKRBXJ3LDMP',
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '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',
  region: process.env.AWS_REGION || 'eu-west-2',
  bucket: process.env.S3_BUCKET || 'beltico-payslips-prod',
};

console.log('☁️ aws config loaded', awsConfig.region);

module.exports = awsConfig;
