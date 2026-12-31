import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.resetModules();
});

describe("Supabase configuration errors", () => {
  it("keeps missing server environment variable names out of thrown errors", async () => {
    vi.stubEnv("SUPABASE_URL", "");
    vi.stubEnv("VITE_SUPABASE_URL", "");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
    const errorLog = vi.spyOn(console, "error").mockImplementation(() => {});
    const { supabaseServiceRole } =
      await import("@/integrations/supabase/client.server");

    expect(() => Reflect.get(supabaseServiceRole, "from")).toThrow(
      "Store services are temporarily unavailable. Please try again later.",
    );
    expect(errorLog).toHaveBeenCalledWith(
      expect.stringContaining("SUPABASE_SERVICE_ROLE_KEY"),
    );
  });
});
