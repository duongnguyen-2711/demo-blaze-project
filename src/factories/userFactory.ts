export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  isActive: boolean;
}

export function userFactory(overrides: Partial<User> = {}): User {
  return {
    id: Math.floor(Math.random() * 100000),
    name: 'Test User',
    email: `user${Date.now()}@example.com`,
    password: 'Password123!',
    isActive: true,
    ...overrides,
  };
} 