export function getBaseUrl(): string {
  const environment = (process.env.ENVIRONMENT || process.env.ENV || 'prod').toLowerCase();
  
  switch (environment) {
    case 'prod':
    case 'production':
      return process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com';
    
    case 'staging':
    case 'stage':
      return process.env.BASE_URL || 'https://staging-demo.orangehrmlive.com';
    
    case 'dev':
    case 'development':
      return process.env.BASE_URL || 'https://dev-demo.orangehrmlive.com';
    
    default:
      return process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com';
  }
} 