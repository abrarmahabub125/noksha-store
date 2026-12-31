import { beforeEach, describe, expect, it, vi } from "vitest";

const { signInWithOAuth } = vi.hoisted(() => ({
  signInWithOAuth: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { signInWithOAuth } },
}));

import { signInWithGoogle } from "@/integrations/auth/auth-client";

describe("Google customer authentication", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("starts Google OAuth and returns to the customer account page", async () => {
    signInWithOAuth.mockResolvedValue({ error: null });

    await expect(signInWithGoogle()).resolves.toBeNull();
    expect(signInWithOAuth).toHaveBeenCalledWith({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/account` },
    });
  });

  it("returns provider errors for display in the account page", async () => {
    signInWithOAuth.mockResolvedValue({
      error: new Error("Google provider is not enabled"),
    });

    await expect(signInWithGoogle()).resolves.toBe(
      "Google provider is not enabled",
    );
  });
});
