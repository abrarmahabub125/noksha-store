// Server-side session read for the root route.
import { createServerFn } from "@tanstack/react-start";

export type ClientSession = {
  user: { id: string; name: string | null; email: string | null };
};

const getSessionFn = createServerFn({ method: "GET" }).handler(async () => {
  const { setResponseHeader } = await import("@tanstack/react-start/server");
  const { getServerUser } = await import("@/integrations/auth/auth.server");
  setResponseHeader("Cache-Control", "private, no-store");
  const user = await getServerUser();
  return user ? { user } : null;
});

// The root route's beforeLoad reads the session with this.
export async function loadSession(): Promise<ClientSession | null> {
  return getSessionFn();
}
