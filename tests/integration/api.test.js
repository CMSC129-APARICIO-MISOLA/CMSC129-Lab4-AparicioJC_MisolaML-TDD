const request = require("supertest");
const app = require("../../backend/app");

describe("Expense API", () => {
  test("POST /expenses creates a valid expense", async () => {
    const res = await request(app)
      .post("/expenses")
      .send({
        title: "Lunch",
        amount: 120.5,
        date: "2026-05-21",
        description: "Food expense",
    });

    expect(res.status).toBe(201);   // 201 means "Created"
    expect(res.body).toMatchObject({
      title: "Lunch",
      amount: 120.5,
      date: "2026-05-21",
      description: "Food expense",
    });
    expect(res.body).toHaveProperty("id");
  });

  test("GET /expenses returns recorded expenses", async () => {
    await request(app)
      .post("/expenses")
      .send({
        title: "Fare",
        amount: 25,
        date: "2026-05-21",
        description: "Jeepney fare",
    });

    const res = await request(app).get("/expenses");

    expect(res.status).toBe(200);   // 200 means "OK"
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});