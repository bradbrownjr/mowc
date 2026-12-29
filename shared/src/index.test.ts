import { describe, expect, it } from "vitest";
import { z } from "zod";
import { HealthzResponseSchema } from "./index.js";

describe("HealthzResponseSchema", () => {
  it("parses a valid healthz response", () => {
    const result = HealthzResponseSchema.parse({ status: "ok", version: "0.1.0" });
    expect(result).toEqual({ status: "ok", version: "0.1.0" });
  });

  it("rejects an invalid status value", () => {
    expect(() => HealthzResponseSchema.parse({ status: "down", version: "0.1.0" })).toThrow();
  });
});

describe("zod config", () => {
  it("runs jitless so the CSP does not report an eval probe", () => {
    expect(z.config().jitless).toBe(true);
  });
});
