import request from "supertest";
import app from "./app.js";

test("unknown route returns 404", async () => {
  const response = await request(app).get("/not-a-real-route");

  expect(response.status).toBe(404);
}); 


test("GET applications rejects request without token", async () => {
  const response = await request(app).get("/api/applications");

  expect(response.status).toBe(401);
}); 


test("GET applications rejects an invalid token", async () => {
  const response = await request(app)
    .get("/api/applications")
    .set("Authorization", "Bearer invalid-token");

  expect(response.status).toBe(401);
});