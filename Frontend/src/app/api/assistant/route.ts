import { FAQS } from "@/content/faqs";
import { SITE } from "@/content/site";

let quota = 30;
let reset = 0;

export async function POST(request: Request) {
  const { CHAT_ENDPOINT, CHAT_MODEL, CHAT_API_KEY } = process.env;
  if (!CHAT_ENDPOINT || !CHAT_MODEL) return new Response(null, { status: 503 });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  const question = (await request.json().catch(() => null))?.question;
  if (typeof question !== "string" || !question.trim() || question.length > 250)
    return new Response(null, { status: 400 });
  if (Date.now() > reset) {
    reset = Date.now() + 60000;
    quota = 30;
  }
  if (quota-- <= 0) return new Response(null, { status: 429 });
  try {
    const response = await fetch(CHAT_ENDPOINT, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(12000),
      headers: {
        "Content-Type": "application/json",
        ...(CHAT_API_KEY ? { Authorization: "Bearer " + CHAT_API_KEY } : {}),
      },
      body: JSON.stringify({
        model: CHAT_MODEL,
        max_tokens: 180,
        messages: [
          {
            role: "system",
            content:
              "Answer briefly in the visitor's language using only these Vortexcubes facts. Never promise results, quote prices or confirm bookings. Direct other questions to " +
              SITE.email +
              ". " +
              JSON.stringify(FAQS),
          },
          { role: "user", content: question },
        ],
      }),
    });
    if (response.ok) {
      const answer = (await response.json()).choices?.[0]?.message?.content;
      if (typeof answer === "string" && answer.trim())
        return Response.json({ answer: answer.slice(0, 1500) });
    }
  } catch {
    /* Browser can answer from bundled FAQs when the model is unavailable. */
  }
  return new Response(null, { status: 502 });
}
