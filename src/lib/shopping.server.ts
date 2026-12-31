import { getServerUser } from "@/integrations/auth/auth.server";
import { getCookie, getRequest, setCookie } from "@tanstack/react-start/server";

export async function shoppingOwner() {
  const user = await getServerUser();
  if (user) return `user:${user.id}`;
  let token = getCookie("noksha-guest-v2");
  if (!token || !/^[a-f0-9]{64}$/.test(token)) {
    token = Array.from(crypto.getRandomValues(new Uint8Array(32)), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
    setCookie("noksha-guest-v2", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      partitioned: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  return `guest:${token}`;
}
