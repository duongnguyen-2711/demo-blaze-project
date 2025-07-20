import { test, expect } from '@playwright/test';

/**
 * Performance Tests - API Load and Stress Testing
 * 
 * These tests focus on:
 * - Load Testing: Testing API performance under expected load
 * - Stress Testing: Testing API behavior under extreme conditions
 */

// Load Testing - API Endpoints
test.describe('API Load Testing', () => {
  test('should handle concurrent user requests to login API', async ({ request }) => {
    const concurrentRequests = 10;
    const promises = [];

    // Create multiple concurrent requests
    for (let i = 0; i < concurrentRequests; i++) {
      promises.push(
        request.post('/web/index.php/auth/validate', {
          data: {
            username: 'Admin',
            password: 'admin123'
          }
        })
      );
    }

    // Execute all requests concurrently
    const startTime = Date.now();
    const responses = await Promise.all(promises);
    const endTime = Date.now();
    const totalTime = endTime - startTime;

    // Verify all requests completed successfully
    for (const response of responses) {
      expect(response.status()).toBe(200);
    }

    // Performance assertions
    expect(totalTime).toBeLessThan(5000); // Should complete within 5 seconds
    console.log(`Load test completed: ${concurrentRequests} concurrent requests in ${totalTime}ms`);
  });
});

// Stress Testing - API Endpoints
test.describe('API Stress Testing', () => {
  test('should handle extreme concurrent load on login API', async ({ request }) => {
    const extremeLoad = 50; // High number of concurrent requests
    const promises = [];

    // Create extreme concurrent load
    for (let i = 0; i < extremeLoad; i++) {
      promises.push(
        request.post('/web/index.php/auth/validate', {
          data: {
            username: 'Admin',
            password: 'admin123'
          }
        })
      );
    }

    const startTime = Date.now();
    const responses = await Promise.allSettled(promises);
    const endTime = Date.now();
    const totalTime = endTime - startTime;

    // Count successful vs failed requests
    const successful = responses.filter(r => r.status === 'fulfilled' && r.value.status() === 200).length;
    const failed = responses.length - successful;

    // Stress test assertions
    expect(successful).toBeGreaterThan(0); // At least some requests should succeed
    expect(totalTime).toBeLessThan(10000); // Should complete within 10 seconds
    
    console.log(`Stress test results:`);
    console.log(`- Total requests: ${extremeLoad}`);
    console.log(`- Successful: ${successful}`);
    console.log(`- Failed: ${failed}`);
    console.log(`- Total time: ${totalTime}ms`);
  });
}); 