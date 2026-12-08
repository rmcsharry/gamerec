import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { buildApp } from "./app.js";

let app: ReturnType<typeof buildApp>;

beforeEach(() => {
  app = buildApp();
});

afterEach(async () => {
  await app.close();
});

describe("GET /hello", () => {
  test("returns the application name", async () => {
    const response = await app.inject({ method: "GET", url: "/hello" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ name: "GameRec" });
  });

  test("allows cross-origin frontend requests", async () => {
    const response = await app.inject({
      method: "OPTIONS",
      url: "/hello",
      headers: {
        origin: "https://frontend.example",
        "access-control-request-method": "GET",
      },
    });

    expect(response.headers["access-control-allow-origin"]).toBe(
      "https://frontend.example",
    );
  });
});
