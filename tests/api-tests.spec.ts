import { test, expect } from '@playwright/test';
import axios from 'axios';

// API Configuration
const API_BASE_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2';
const LOGIN_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate';

test.describe('API Automation Tests', () => {
  let authToken: string;

  test.beforeAll(async () => {
    // Get authentication token for API tests
    try {
      const loginResponse = await axios.post(LOGIN_URL, {
        username: 'Admin',
        password: 'admin123'
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      // Extract token from response (adjust based on actual API response)
      authToken = loginResponse.data.token || loginResponse.headers['authorization'];
    } catch (error) {
      console.log('Could not get auth token, some tests may fail');
    }
  });

  test.describe('Authentication API Tests', () => {
    test('should authenticate with valid credentials', { tag: ['@api', '@auth', '@regression'] }, async ({ request }) => {
      const response = await request.post(LOGIN_URL, {
        data: {
          username: 'Admin',
          password: 'admin123'
        }
      });

      expect(response.status()).toBe(200);
      
      const responseBody = await response.json();
      expect(responseBody).toBeDefined();
      
      // Verify response structure
      expect(responseBody).toHaveProperty('authenticated');
      expect(responseBody.authenticated).toBe(true);
    });

    test('should reject invalid credentials', { tag: ['@api', '@auth', '@regression'] }, async ({ request }) => {
      const response = await request.post(LOGIN_URL, {
        data: {
          username: 'invalid',
          password: 'invalid'
        }
      });

      expect(response.status()).toBe(401);
      
      const responseBody = await response.json();
      expect(responseBody).toHaveProperty('error');
    });

    test('should handle missing credentials', { tag: ['@api', '@auth', '@regression'] }, async ({ request }) => {
      const response = await request.post(LOGIN_URL, {
        data: {}
      });

      expect(response.status()).toBe(400);
    });
  });

  test.describe('Employee API Tests', () => {
    test('should get employee list', { tag: ['@api', '@employee', '@regression'] }, async ({ request }) => {
      const response = await request.get(`${API_BASE_URL}/employee`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(200);
      
      const employees = await response.json();
      expect(Array.isArray(employees)).toBe(true);
      
      // Verify employee data structure
      if (employees.length > 0) {
        const employee = employees[0];
        expect(employee).toHaveProperty('employeeId');
        expect(employee).toHaveProperty('firstName');
        expect(employee).toHaveProperty('lastName');
      }
    });

    test('should create new employee', { tag: ['@api', '@employee', '@regression'] }, async ({ request }) => {
      const employeeData = {
        firstName: 'John',
        lastName: 'Doe',
        middleName: 'M',
        employeeId: 'EMP001'
      };

      const response = await request.post(`${API_BASE_URL}/employee`, {
        data: employeeData,
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(201);
      
      const createdEmployee = await response.json();
      expect(createdEmployee).toHaveProperty('employeeId');
      expect(createdEmployee.firstName).toBe(employeeData.firstName);
      expect(createdEmployee.lastName).toBe(employeeData.lastName);
    });

    test('should update employee information', { tag: ['@api', '@employee', '@regression'] }, async ({ request }) => {
      const employeeId = 'EMP001';
      const updateData = {
        firstName: 'Jane',
        lastName: 'Smith'
      };

      const response = await request.put(`${API_BASE_URL}/employee/${employeeId}`, {
        data: updateData,
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(200);
      
      const updatedEmployee = await response.json();
      expect(updatedEmployee.firstName).toBe(updateData.firstName);
      expect(updatedEmployee.lastName).toBe(updateData.lastName);
    });

    test('should delete employee', { tag: ['@api', '@employee', '@regression'] }, async ({ request }) => {
      const employeeId = 'EMP001';

      const response = await request.delete(`${API_BASE_URL}/employee/${employeeId}`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(204);
    });
  });

  test.describe('Job API Tests', () => {
    test('should get job titles', { tag: ['@api', '@job', '@regression'] }, async ({ request }) => {
      const response = await request.get(`${API_BASE_URL}/admin/job-titles`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(200);
      
      const jobTitles = await response.json();
      expect(Array.isArray(jobTitles)).toBe(true);
    });

    test('should create new job title', { tag: ['@api', '@job', '@regression'] }, async ({ request }) => {
      const jobData = {
        title: 'Software Engineer',
        description: 'Develops software applications',
        specification: 'Bachelor degree in Computer Science',
        note: 'Full-time position'
      };

      const response = await request.post(`${API_BASE_URL}/admin/job-titles`, {
        data: jobData,
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(201);
      
      const createdJob = await response.json();
      expect(createdJob).toHaveProperty('id');
      expect(createdJob.title).toBe(jobData.title);
    });
  });

  test.describe('API Performance Tests', () => {
    test('should respond within performance budget', { tag: ['@api', '@performance', '@regression'] }, async ({ request }) => {
      const startTime = Date.now();
      
      const response = await request.get(`${API_BASE_URL}/employee`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      const responseTime = Date.now() - startTime;
      
      expect(response.status()).toBe(200);
      expect(responseTime).toBeLessThan(2000); // 2 seconds max
    });

    test('should handle concurrent requests', { tag: ['@api', '@performance', '@regression'] }, async ({ request }) => {
      const concurrentRequests = 5;
      const promises = [];

      for (let i = 0; i < concurrentRequests; i++) {
        promises.push(
          request.get(`${API_BASE_URL}/employee`, {
            headers: {
              'Authorization': `Bearer ${authToken}`,
              'Content-Type': 'application/json'
            }
          })
        );
      }

      const responses = await Promise.all(promises);
      
      // All requests should succeed
      responses.forEach(response => {
        expect(response.status()).toBe(200);
      });
    });
  });

  test.describe('API Error Handling', () => {
    test('should handle invalid endpoint', { tag: ['@api', '@error', '@regression'] }, async ({ request }) => {
      const response = await request.get(`${API_BASE_URL}/invalid-endpoint`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(404);
    });

    test('should handle unauthorized access', { tag: ['@api', '@error', '@regression'] }, async ({ request }) => {
      const response = await request.get(`${API_BASE_URL}/employee`, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(401);
    });

    test('should handle malformed JSON', { tag: ['@api', '@error', '@regression'] }, async ({ request }) => {
      const response = await request.post(LOGIN_URL, {
        data: 'invalid json',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(400);
    });
  });

  test.describe('API Data Validation', () => {
    test('should validate employee data structure', { tag: ['@api', '@validation', '@regression'] }, async ({ request }) => {
      const response = await request.get(`${API_BASE_URL}/employee`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(200);
      
      const employees = await response.json();
      
      if (employees.length > 0) {
        const employee = employees[0];
        
        // Validate required fields
        expect(employee).toHaveProperty('employeeId');
        expect(employee).toHaveProperty('firstName');
        expect(employee).toHaveProperty('lastName');
        
        // Validate data types
        expect(typeof employee.employeeId).toBe('string');
        expect(typeof employee.firstName).toBe('string');
        expect(typeof employee.lastName).toBe('string');
        
        // Validate data constraints
        expect(employee.firstName.length).toBeGreaterThan(0);
        expect(employee.lastName.length).toBeGreaterThan(0);
      }
    });

    test('should validate pagination', { tag: ['@api', '@validation', '@regression'] }, async ({ request }) => {
      const response = await request.get(`${API_BASE_URL}/employee?limit=10&offset=0`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });

      expect(response.status()).toBe(200);
      
      const employees = await response.json();
      
      // Validate pagination structure
      expect(employees).toHaveProperty('data');
      expect(employees).toHaveProperty('total');
      expect(employees).toHaveProperty('limit');
      expect(employees).toHaveProperty('offset');
      
      // Validate pagination logic
      expect(employees.data.length).toBeLessThanOrEqual(employees.limit);
      expect(employees.offset).toBeGreaterThanOrEqual(0);
    });
  });
}); 