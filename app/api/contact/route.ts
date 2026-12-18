import { NextRequest, NextResponse } from "next/server";

const DEFAULT_SHEET_ID = "1buc_TIWvN0GPAooGhARkF5-omCs8rr8fkVEjX9n_9SU";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
    const sheetId = process.env.GOOGLE_SHEET_ID?.trim() || DEFAULT_SHEET_ID;

    if (!webhookUrl) {
      return NextResponse.json(
        {
          error:
            "Google Sheet webhook is not configured yet. Set GOOGLE_SHEET_WEBHOOK_URL in your environment variables."
        },
        { status: 500 }
      );
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(webhookUrl);
    } catch {
      return NextResponse.json(
        { error: "GOOGLE_SHEET_WEBHOOK_URL is not a valid URL." },
        { status: 500 }
      );
    }

    if (parsedUrl.protocol !== "https:") {
      return NextResponse.json(
        { error: "GOOGLE_SHEET_WEBHOOK_URL must use https://." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (name.length > 200 || email.length > 320 || message.length > 5000) {
      return NextResponse.json(
        { error: "Input exceeds maximum allowed length." },
        { status: 400 }
      );
    }

    const timestamp = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata"
    });

    const sheetRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sheetId,
        timestamp,
        name,
        email,
        message
      }),
      redirect: "follow",
      cache: "no-store"
    });

    const rawText = await sheetRes.text();
    let result: { success?: boolean; error?: string } | null = null;
    try {
      result = JSON.parse(rawText);
    } catch {
      result = null;
    }

    if (!sheetRes.ok || !result || result.success !== true) {
      console.error("Google Sheet webhook error:", {
        status: sheetRes.status,
        bodyPreview: rawText.slice(0, 300)
      });

      const errorMessage = result?.error
        ? `Google Sheet rejected the message: ${result.error}`
        : rawText.includes("accounts.google.com") || rawText.includes("<!DOCTYPE html")
          ? "Google Apps Script returned a webpage instead of JSON. Make sure the Web App is deployed with 'Who has access: Anyone' and uses the /exec URL."
          : `Failed to save message to Google Sheet (HTTP ${sheetRes.status}).`;

      return NextResponse.json({ error: errorMessage }, { status: 502 });
    }

    return NextResponse.json({
      success: true,
      message: "Signal transmitted! Your message has been saved to the Google Sheet."
    });
  } catch (error: unknown) {
    const details = error instanceof Error ? error.message : String(error);
    console.error("Error saving message to Google Sheet:", details);
    return NextResponse.json(
      { error: `Failed to transmit your message: ${details}` },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    configured: Boolean(process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim()),
    sheetId: process.env.GOOGLE_SHEET_ID?.trim() || DEFAULT_SHEET_ID
  });
}
