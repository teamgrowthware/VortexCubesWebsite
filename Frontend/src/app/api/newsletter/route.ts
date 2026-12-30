import { submission } from "@/lib/submission";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { subscribe } from "@/lib/store";

const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please agree to the Privacy Policy to subscribe.",
    }),
  }),
});

export async function POST(req: NextRequest) {
  try {
    const body = await submission(req, "newsletter");
    if (body instanceof Response) return body;
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      const firstErr =
        parsed.error.issues[0]?.message ||
        "Please enter a valid email and accept privacy consent.";
      return NextResponse.json({ error: firstErr }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase();
    await subscribe(email);
    return NextResponse.json({
      ok: true,
      message:
        "Subscription recorded. You'll receive practical engineering, AI, and product insights from Vortexcubes.",
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Unable to save subscription right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}
