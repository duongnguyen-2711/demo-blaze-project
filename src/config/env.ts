export function getRegion(country: string): string {
  const aps1 = ['sg','tw','my','hk','vn','id','ph','kr','th'];
  const aps2 = ['au','nz'];
  const eu = ['de'];
  const usw2 = ['us'];
  const c = country.toLowerCase();
  if (aps1.includes(c)) return 'aps1';
  if (aps2.includes(c)) return 'aps2';
  if (eu.includes(c)) return 'eu';
  if (usw2.includes(c)) return 'usw2';
  throw new Error(`Unsupported country: ${country}`);
}

export function getCountry(): string {
  return (process.env.COUNTRY || 'sg').toLowerCase();
}

export function getBaseUrl(): string {
  const env = process.env.ENVIRONMENT || 'staging';
  const country = getCountry();
  const region = getRegion(country);
  if (env === 'prod') {
    return `https://grp-merchant-service.internal.prod-${region}.svc.shopback.com`;
  } else {
    // default to staging
    return `https://grp-merchant-service.internal.staging-${region}.non-prod.svc.shopback.com`;
  }
}

export function getShopbackAgent(): string {
  const agentType = (process.env.AGENT_TYPE || 'ios').toLowerCase();
  switch (agentType) {
    case 'ios':
      return 'sbiosagent/v1.0';
    case 'android':
      return 'sbandroidagent/v1.0';
    case 'web':
      return 'sbconsumeragent/v1.0';
    case 'mweb':
      return 'sbmwebagent/v1.0';
    default:
      throw new Error(`Unsupported AGENT_TYPE: ${agentType}`);
  }
}

export function getBrowserStackUsername(): string {
  const username = process.env.BROWSERSTACK_USERNAME;
  if (!username) {
    throw new Error('BROWSERSTACK_USERNAME environment variable is required');
  }
  return username;
}

export function getBrowserStackAccessKey(): string {
  const accessKey = process.env.BROWSERSTACK_ACCESS_KEY;
  if (!accessKey) {
    throw new Error('BROWSERSTACK_ACCESS_KEY environment variable is required');
  }
  return accessKey;
}

export function getBrowserStackAuth(): string {
  return `${getBrowserStackUsername()}:${getBrowserStackAccessKey()}`;
} 