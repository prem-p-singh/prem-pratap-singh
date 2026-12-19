import { get } from "@vercel/blob";
import { NextResponse } from "next/server";
import { personal } from "@/profile/personal";

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const BUTTONDOWN_EMAILS_URL = "https://api.buttondown.com/v1/emails";
const TURNSTILE_ACTION = "cv_download";
const PRODUCTION_HOSTNAMES = new Set(["prempsingh.com", "www.prempsingh.com"]);
// Braces and angle brackets are refused because Buttondown treats them as template code or HTML.
const EMAIL_PATTERN = /^[^\s@{}<>]+@[^\s@{}<>]+\.[^\s@{}<>]+$/;
const PHONE_PATTERN = /^\+?[\d ().-]{7,30}$/;
const CV_FILENAME = "Prem_Pratap_Singh_Resume.pdf";

type CvRequestBody = {
  email?: unknown;
  phone?: unknown;
  turnstileToken?: unknown;
  website?: unknown;
};

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const fail = (message: string, status: number) => NextResponse.json({ message }, { status });

function isPhone(phone: string) {
  const digits = phone.replace(/\D/g, "").length;
  return PHONE_PATTERN.test(phone) && digits >= 7 && digits <= 15;
}

async function isHuman(token: string, secret: string, request: Request) {
  const ipAddress = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const response = await fetch(TURNSTILE_VERIFY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, response: token, ...(ipAddress ? { remoteip: ipAddress } : {}) }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`Turnstile returned ${response.status}.`);

  const result = (await response.json()) as { action?: string; hostname?: string; success?: boolean };
  const hostnameIsAllowed =
    PRODUCTION_HOSTNAMES.has(result.hostname ?? "") ||
    (process.env.NODE_ENV !== "production" && result.hostname === new URL(request.url).hostname);

  return result.success === true && result.action === TURNSTILE_ACTION && hostnameIsAllowed;
}

// Buttondown has no plain "send one email" call, so this writes a draft, sends the draft to the
// site owner only, then deletes it. It must never be anything but a draft: Buttondown's default
// status sends to every subscriber.
async function emailOwner(email: string, phone: string, apiKey: string) {
  const buttondown = async (method: "POST" | "DELETE", path: string, body?: object) => {
    const response = await fetch(`${BUTTONDOWN_EMAILS_URL}${path}`, {
      method,
      headers: { Authorization: `Token ${apiKey}`, "Content-Type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}),
      cache: "no-store",
    });
    if (!response.ok) {
      const step = path.endsWith("/send-draft") ? "send-draft" : method === "POST" ? "create" : "delete";
      const reason = (await response.text()).slice(0, 300);
      throw new Error(`Buttondown ${step} returned ${response.status}: ${reason}`);
    }
    return response;
  };

  const created = await buttondown("POST", "", {
    subject: "Your CV was downloaded",
    body: `Email: ${email || "not given"}\n\nPhone: ${phone || "not given"}\n\nTime: ${new Date().toUTCString()}`,
    status: "draft",
    archival_mode: "disabled",
  });
  const draft = (await created.json()) as { id?: string; status?: string };
  if (!draft.id) throw new Error("Buttondown returned no draft id.");

  try {
    if (draft.status !== "draft") throw new Error("Buttondown did not save the alert as a draft.");
    await buttondown("POST", `/${draft.id}/send-draft`, { recipients: [personal.email] });
  } finally {
    await buttondown("DELETE", `/${draft.id}`);
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as CvRequestBody | null;
  const email = text(body?.email).toLowerCase();
  const phone = text(body?.phone);
  const token = text(body?.turnstileToken);

  if (!email && !phone) return fail("Please enter an email address or a phone number.", 400);
  if (email && (email.length > 254 || !EMAIL_PATTERN.test(email))) {
    return fail("Please check the email address and try again.", 400);
  }
  if (phone && !isPhone(phone)) return fail("Please check the phone number and try again.", 400);
  // The second case is the hidden field that only bots fill in.
  if (!token || text(body?.website)) {
    return fail("Please complete the security check and try again.", 400);
  }

  const turnstileSecretKey = process.env.TURNSTILE_SECRET_KEY;
  const buttondownApiKey = process.env.BUTTONDOWN_API_KEY;

  if (!turnstileSecretKey || !buttondownApiKey) {
    console.error("CV download needs TURNSTILE_SECRET_KEY and BUTTONDOWN_API_KEY.");
    return fail("The CV download is temporarily unavailable. Please try again soon.", 503);
  }

  try {
    if (!(await isHuman(token, turnstileSecretKey, request))) {
      return fail("The security check expired or failed. Please try again.", 403);
    }

    const cv = await get(CV_FILENAME, { access: "private" });
    if (cv?.statusCode !== 200) throw new Error("The CV is missing from Blob storage.");

    // A failed notification is our problem, not the visitor's: they still get the CV.
    await emailOwner(email, phone, buttondownApiKey).catch((error) =>
      console.error("CV download notification failed.", error)
    );

    return new NextResponse(cv.stream, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${CV_FILENAME}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (error) {
    console.error("CV download failed.", error);
    return fail("We could not fetch the CV. Please try again soon.", 502);
  }
}
