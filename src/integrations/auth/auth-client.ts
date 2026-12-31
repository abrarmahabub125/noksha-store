// Supabase Auth client for the browser.
import { useEffect, useState } from "react";

import { supabase } from "@/integrations/supabase/client";

export type AuthSession = {
  user: {
    id: string;
    name: string | null;
    email: string | null;
  };
} | null;

function toAuthSession(
  session: Awaited<
    ReturnType<typeof supabase.auth.getSession>
  >["data"]["session"],
): AuthSession {
  if (!session?.user) return null;
  const { id, email, user_metadata } = session.user;
  const fullName = user_metadata["full_name"];
  const name = typeof fullName === "string" ? fullName : user_metadata["name"];
  return {
    user: {
      id,
      name: typeof name === "string" ? name : null,
      email: email ?? null,
    },
  };
}

// Subscribe to Supabase Auth and expose the customer session to the UI.
export function useSession(): {
  data: AuthSession;
  isPending: boolean;
  error: string | null;
} {
  const [data, setData] = useState<AuthSession>(null);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    try {
      const auth = supabase.auth;
      void auth
        .getSession()
        .then(({ data: sessionData, error: sessionError }) => {
          if (!active) return;
          if (sessionError) setError(sessionError.message);
          setData(toAuthSession(sessionData.session));
          setIsPending(false);
        })
        .catch((sessionError: unknown) => {
          if (!active) return;
          setError(
            sessionError instanceof Error
              ? sessionError.message
              : "Your account could not be checked.",
          );
          setIsPending(false);
        });
      const { data } = auth.onAuthStateChange((_event, newSession) => {
        if (!active) return;
        setError(null);
        setData(toAuthSession(newSession));
        setIsPending(false);
      });
      unsubscribe = () => data.subscription.unsubscribe();
    } catch (sessionError) {
      setError(
        sessionError instanceof Error
          ? sessionError.message
          : "Your account could not be checked.",
      );
      setIsPending(false);
    }
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  return { data, isPending, error };
}

export async function signInWithGoogle(): Promise<string | null> {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/account`,
    },
  });
  return error?.message ?? null;
}

export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}
