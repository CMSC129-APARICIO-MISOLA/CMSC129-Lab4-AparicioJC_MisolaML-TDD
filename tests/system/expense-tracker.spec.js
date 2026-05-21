// tests/system/expense-tracker.spec.js
const { test, expect, request: apiRequest } = require("@playwright/test");
 
async function seedExpense(request, overrides = {}) {
  const res = await request.post("/expenses", {
    data: {
      title: "Tuition",
      amount: 50000,
      date: "2024-06-01",
      description: "New Semester tuition",
      ...overrides,
    },
  });
  return res.json();
}
 
test("As a user, I want to record my expenses with title, amount, date and description so that I can keep track of them.", async ({ page }) => {
  await page.goto("/");
 
  await page.getByTestId("expense-title").fill("Tuition");
  await page.getByTestId("expense-amount").fill("50000");
  await page.getByTestId("expense-date").fill("2024-06-01");
  await page.getByTestId("expense-description").fill("New Semester tuition");
 
  await page.getByTestId("expense-submit-btn").click();
 
  await expect(page.getByTestId("expense-list")).toContainText("Tuition");
  await expect(page.getByTestId("expense-list")).toContainText("50000");
});
 
test("As a user, I want to view my expenses with hidden description so that I can track my spending without much visual clutter", async ({ page, request }) => {
  await seedExpense(request);
 
  await page.goto("/");
 
  const firstExpense = page.getByTestId("expense-item").first();
 
  await expect(firstExpense.getByTestId("expense-description-text")).toBeHidden();
 
  await firstExpense.click();
  await expect(firstExpense.getByTestId("expense-description-text")).toBeVisible();
});
 
test("As a user, I want to edit and delete recorded expenses so that I rectify or remove incorrect recorded information.", async ({ page, request }) => {
  await seedExpense(request);
 
  await page.goto("/");
 
  const firstExpense = page.getByTestId("expense-item").first();
  await firstExpense.getByTestId("expense-edit-btn").click();
  await expect(page.getByTestId("edit-expense-title")).not.toBeEmpty();
 
  await page.getByTestId("edit-expense-title").clear();
  await page.getByTestId("edit-expense-title").fill("Updated Tuition");
 
  await page.getByTestId("edit-expense-amount").clear();
  await page.getByTestId("edit-expense-amount").fill("1800");
 
  await page.getByTestId("edit-expense-save-btn").click();
 
  await expect(page.getByTestId("expense-list")).toContainText("Updated Tuition");
  await expect(page.getByTestId("expense-list")).toContainText("1800");
});