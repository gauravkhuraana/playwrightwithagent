import { test, expect } from '@playwright/test';

test.describe('Gaurav Khurana Website Tests', () => {
  test('should load the homepage successfully', async ({ page }) => {
    // Navigate to the website
    await page.goto('/');
    
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    // Check that the page title is not empty
    const title = await page.title();
    expect(title).toBeTruthy();
    console.log('Page title:', title);
    
    // Take a screenshot for verification
    await page.screenshot({ path: 'homepage-screenshot.png' });
  });

  test('should have proper page structure', async ({ page }) => {
    // Navigate to the website
    await page.goto('/');
    
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    // Check for common elements that might be on the page
    const body = await page.locator('body');
    await expect(body).toBeVisible();
    
    // Check if there are any headings on the page
    const headings = await page.locator('h1, h2, h3, h4, h5, h6').count();
    console.log('Number of headings found:', headings);
    
    // Check if there are any links on the page
    const links = await page.locator('a').count();
    console.log('Number of links found:', links);
    
    // Verify the page is interactive
    await expect(page).toHaveURL(/gauravkhurana\.in/);
  });

  test('should be responsive and load quickly', async ({ page }) => {
    // Start measuring load time
    const startTime = Date.now();
    
    // Navigate to the website
    await page.goto('/');
    
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    const loadTime = Date.now() - startTime;
    console.log('Page load time:', loadTime, 'ms');
    
    // Check that the page loads within a reasonable time (10 seconds)
    expect(loadTime).toBeLessThan(10000);
    
    // Test different viewport sizes
    await page.setViewportSize({ width: 375, height: 667 }); // Mobile
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'mobile-view.png' });
    
    await page.setViewportSize({ width: 768, height: 1024 }); // Tablet
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'tablet-view.png' });
    
    await page.setViewportSize({ width: 1920, height: 1080 }); // Desktop
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'desktop-view.png' });
  });

  test('should handle navigation and basic interactions', async ({ page }) => {
    // Navigate to the website
    await page.goto('/');
    
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    // Try to find and click on navigation links if they exist
    const navLinks = await page.locator('nav a, .nav a, .menu a').all();
    
    if (navLinks.length > 0) {
      console.log('Found navigation links:', navLinks.length);
      
      // Click on the first navigation link if it exists
      const firstLink = navLinks[0];
      const linkText = await firstLink.textContent();
      console.log('Clicking on link:', linkText);
      
      await firstLink.click();
      await page.waitForLoadState('networkidle');
      
      // Verify we're still on the same domain
      const currentUrl = page.url();
      expect(currentUrl).toContain('gauravkhurana.in');
    } else {
      console.log('No navigation links found');
    }
    
    // Go back to homepage
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });
});
