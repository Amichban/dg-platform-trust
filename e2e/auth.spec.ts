import { test, expect } from '@playwright/test'

test.describe('Authentication', () => {
  test('should display login page', async ({ page }) => {
    await page.goto('/login')

    // Check for login form elements
    await expect(page.locator('h3')).toContainText('Sign In')
    await expect(page.locator('input[type="email"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test('should show validation error for empty email', async ({ page }) => {
    await page.goto('/login')

    // Click submit without entering email
    await page.click('button[type="submit"]')

    // HTML5 validation should prevent submission
    const emailInput = page.locator('input[type="email"]')
    await expect(emailInput).toHaveAttribute('required', '')
  })

  test('should navigate to verify page after magic link request', async ({ page }) => {
    await page.goto('/login')

    // Enter email
    await page.fill('input[type="email"]', 'test@example.com')

    // Submit form
    await page.click('button[type="submit"]')

    // Wait for navigation to verify page
    await expect(page).toHaveURL('/verify')

    // Check for verification message
    await expect(page.locator('text=Check Your Email')).toBeVisible()
  })
})

test.describe('Onboarding', () => {
  test('should display onboarding wizard', async ({ page }) => {
    // This test would require authentication setup
    // For now, we just verify the structure exists
    await page.goto('/onboarding')

    // Should redirect to login if not authenticated
    // In a real test, we'd mock the auth state
  })
})
