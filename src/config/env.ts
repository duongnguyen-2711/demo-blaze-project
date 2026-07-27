import dotenv from 'dotenv';

dotenv.config();

type EnvironmentName = 'prod' | 'staging' | 'dev';

type AppConfig = {
  environment: EnvironmentName;
  baseUrl: string;
  credentials: {
    username: string;
    password: string;
  };
  timeouts: {
    default: number;
    dialog: number;
    visibility: number;
  };
};

function getEnvironmentName(): EnvironmentName {
  const value = (process.env.ENVIRONMENT || process.env.ENV || 'prod').toLowerCase();

  if (value === 'staging' || value === 'stage') {
    return 'staging';
  }

  if (value === 'dev' || value === 'development') {
    return 'dev';
  }

  return 'prod';
}

function getOptionalEnv(name: string): string {
  return process.env[name]?.trim() || '';
}

export function getAppConfig(): AppConfig {
  const environment = getEnvironmentName();

  const configs: Record<EnvironmentName, AppConfig> = {
    prod: {
      environment: 'prod',
      baseUrl: process.env.BASE_URL || 'https://www.demoblaze.com/',
      credentials: {
        username: getOptionalEnv('DEMO_BLAZE_USERNAME'),
        password: getOptionalEnv('DEMO_BLAZE_PASSWORD'),
      },
      timeouts: {
        default: Number(process.env.DEFAULT_TIMEOUT || 10000),
        dialog: Number(process.env.DIALOG_TIMEOUT || 2000),
        visibility: Number(process.env.VISIBILITY_TIMEOUT || 10000),
      },
    },
    staging: {
      environment: 'staging',
      baseUrl: process.env.BASE_URL || 'https://www.demoblaze.com/',
      credentials: {
        username: getOptionalEnv('DEMO_BLAZE_USERNAME'),
        password: getOptionalEnv('DEMO_BLAZE_PASSWORD'),
      },
      timeouts: {
        default: Number(process.env.DEFAULT_TIMEOUT || 12000),
        dialog: Number(process.env.DIALOG_TIMEOUT || 2500),
        visibility: Number(process.env.VISIBILITY_TIMEOUT || 12000),
      },
    },
    dev: {
      environment: 'dev',
      baseUrl: process.env.BASE_URL || 'https://www.demoblaze.com/',
      credentials: {
        username: getOptionalEnv('DEMO_BLAZE_USERNAME'),
        password: getOptionalEnv('DEMO_BLAZE_PASSWORD'),
      },
      timeouts: {
        default: Number(process.env.DEFAULT_TIMEOUT || 15000),
        dialog: Number(process.env.DIALOG_TIMEOUT || 3000),
        visibility: Number(process.env.VISIBILITY_TIMEOUT || 15000),
      },
    },
  };

  return configs[environment];
}

export function getBaseUrl(): string {
  return getAppConfig().baseUrl;
}

export function getDemoBlazeCredentials(): {
  username: string;
  password: string;
} {
  const { username, password } = getAppConfig().credentials;

  if (!username || !password) {
    throw new Error(
      'Missing DEMO_BLAZE_USERNAME or DEMO_BLAZE_PASSWORD. ' +
      'Please configure them in your .env file or GitHub Secrets.'
    );
  }

  return { username, password };
}

export function getTimeouts() {
  return getAppConfig().timeouts;
}