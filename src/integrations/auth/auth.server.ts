// Server-side Supabase Auth session read from the request cookies.
import { createServerClient } from "@supabase/ssr";
import type { Database } from "@/integrations/supabase/types";

export async function createSupabaseAuthServerClient() {
  const { getCookies, setCookie } =
    await import("@tanstack/react-start/server");
  const supabaseUrl =
    process.env["SUPABASE_URL"] ?? process.env["VITE_SUPABASE_URL"];
  const supabaseKey =
    process.env["SUPABASE_PUBLISHABLE_KEY"] ??
    process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!supabaseUrl || !supabaseKey) {
    const missing = [
      ...(!supabaseUrl ? ["SUPABASE_URL or VITE_SUPABASE_URL"] : []),
      ...(!supabaseKey
        ? ["SUPABASE_PUBLISHABLE_KEY or VITE_SUPABASE_PUBLISHABLE_KEY"]
        : []),
    ];
    console.error(
      `[Supabase Auth] Missing Supabase environment variable(s): ${missing.join(", ")}.`,
    );
    throw new Error(
      "Account services are temporarily unavailable. Please try again later.",
    );
  }

  return createServerClient<Database>(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () =>
        Object.entries(getCookies()).map(([name, value]) => ({ name, value })),
      setAll: (cookies) =>
        cookies.forEach(({ name, value, options }) =>
          setCookie(name, value, options),
        ),
    },
  });
}

export async function getServerUser(): Promise<{
  id: string;
  name: string | null;
  email: string | null;
} | null> {
  const { getRequest } = await import("@tanstack/react-start/server");
  if (!getRequest()) return null;

  const supabase = await createSupabaseAuthServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error?.name === "AuthSessionMissingError") return null;
  if (error) throw error;
  if (!data.user) return null;

  const fullName = data.user.user_metadata["full_name"];
  const name =
    typeof fullName === "string" ? fullName : data.user.user_metadata["name"];
  return {
    id: data.user.id,
    name: typeof name === "string" ? name : null,
    email: data.user.email ?? null,
  };
}
