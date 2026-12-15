import { test, expect } from "@playwright/test";

test.describe("Automation Course Filter Tests", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("https://practicetestautomation.com/practice-test-table/");
    });

    test("Verify filter selections", async ({ page }) => {

        // Language - Java
        const java = page.getByLabel("Java");
        await java.check();
        await expect(java).toBeChecked();


        const beginner = page.getByLabel("Beginner");
        await beginner.check();
        await expect(beginner).toBeChecked();


        const intermediate = page.getByLabel("Intermediate");
        await intermediate.uncheck();
        await expect(intermediate).not.toBeChecked();

        const advanced = page.getByLabel("Advanced");
        await advanced.uncheck();
        await expect(advanced).not.toBeChecked();


        const enrollment = page.locator("select").nth(0);
        await enrollment.selectOption({ label: "10,000+" });
        await expect(enrollment).toHaveValue("10000");

        const sort = page.locator("select").nth(1);
        await sort.selectOption({ label: "Enrollments" });
        await expect(sort).toHaveValue("enrollments");
    });
});