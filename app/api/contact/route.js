import { site } from "@/data/site";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      return Response.json(
        { error: "Resend is not configured. Add RESEND_API_KEY and RESEND_FROM in your environment." },
        { status: 500 }
      );
    }

    const recipient = process.env.RESEND_TO || site.email;
    const sender = process.env.RESEND_FROM || process.env.RESEND_TO || "onboarding@resend.dev";

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `Portfolio contact from ${name}`,
        html: `<p>${message.replace(/\n/g, "<br />")}</p><p><strong>From:</strong> ${name} &lt;${email}&gt;</p>`,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Resend delivery failed");
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json({ error: error.message || "Failed to send message" }, { status: 500 });
  }
}
