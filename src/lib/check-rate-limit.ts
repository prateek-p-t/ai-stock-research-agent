import { ratelimit } from "./rate-limit";

export async function checkRateLimit(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";

  const { success } = await ratelimit.limit(ip);

  if (!success) {
    return Response.json(
      { error: "Too many requests" },
      { status: 429 }
    );
  }

  return null;
}
