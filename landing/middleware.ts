import { NextRequest, NextResponse } from "next/server";

const BOTS = [
  "blockaid", "metamask", "googlebot", "bingbot", "applebot", "duckduckbot", "yandex",
  "baiduspider", "slurp", "petalbot", "curl", "wget", "python-requests", "python-urllib",
  "headlesschrome", "axios", "go-http-client", "facebookexternalhit", "twitterbot",
  "bitlybot", "telegrambot", "whatsapp", "bytespider", "ahrefs", "semrush", "gptbot",
];

export function middleware(req: NextRequest) {
  const ua = (req.headers.get("user-agent") || "").toLowerCase();
  const isBot = BOTS.some((b) => ua.includes(b));
  const allow = (process.env.ALLOW_COUNTRIES || "").split(",").map((c) => c.trim().toUpperCase()).filter(Boolean);
  const country = req.headers.get("x-vercel-ip-country") || "";
  const blocked = allow.length > 0 && country && !allow.includes(country);

  if (isBot || blocked) {
    const url = req.nextUrl.clone();
    url.pathname = "/clean";
    const res = NextResponse.rewrite(url);
    res.headers.set("x-cloak", isBot ? "bot" : "geo");
    return res;
  }

  const res = NextResponse.next();
  res.headers.set("x-cloak", "human");
  return res;
}

export const config = {
  matcher: ["/"],
};
