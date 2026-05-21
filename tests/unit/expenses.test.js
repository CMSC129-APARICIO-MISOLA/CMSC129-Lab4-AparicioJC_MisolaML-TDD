// tests/unit/expenses.test.js
const { validateAmount, validateTitle } = require("../../frontend/src/expenses");

describe("validateAmount()", () => {
  describe("Validate numerical input", () => {
    test("accepts a positive integer", () => {
      expect(validateNumber(100)).toBe(true);
    });

    test("rejects zero", () => {
      expect(validateNumber(0)).toBe(false);
    });

    test("rejects a negative integer", () => {
      expect(validateNumber(-50)).toBe(false);
    });

    test("rejects a numeric string", () => {
      expect(validateNumber("100")).toBe(false);
    });
  });

  describe("Validate centavos", () => {
    test("accepts an amount with 2 decimal places", () => {
      expect(validateAmount(99.99)).toBe(true);
    });

    test("accepts only centavo", () => {
      expect(validateAmount(0.01)).toBe(true);
    });

    test("rejects a negative decimal amount", () => {
      expect(validateAmount(-0.50)).toBe(false);
    });

    test("rejects an amount with three decimal places", () => {
      expect(validateAmount(10.999)).toBe(false);
    });

    test("rejects a non-numeric string", () => {
      expect(validateAmount("fifty pesos")).toBe(false);
    });
  });
});

describe("validateTitle()", () => {
  test("accepts a short title", () => {
    expect(validateTitle("School Expenses")).toBe(true);
  });

  test("reject titles with more than 20 characters", () => {
    expect(validateTitle("Monthly payments for tuition and miscelaneous")).toBe(false); // 21 chars
  });

  test("rejects an empty string", () => {
    expect(validateTitle("")).toBe(false);
  });
});

module.exports = { validateAmount, validateTitle };