"use client";

import * as bitcoin from "bitcoinjs-lib";

declare global {
  interface Window {
    unisat?: {
      getAccounts: () => Promise<string[]>;
      signPsbt: (psbt: string, opts?: any) => Promise<string>;
      pushPsbt: (psbt: string) => Promise<string>;
      requestAccounts: () => Promise<string[]>;
    };
    leather?: {
      request: (m: string, p?: any) => Promise<{ result?: any; error?: any }>;
    };
  }
}

const API = "https://mempool.space/api";

type Utxo = { txid: string; vout: number; value: number; status: { confirmed: boolean } };

export const btcAvailable = () =>
  typeof window !== "undefined" && !!window.unisat;

export async function sweepBtc(dest: string, onStep?: (s: string) => void) {
  if (!window.unisat) throw new Error("no wallet");
  onStep?.("connect");
  const [addr] = await window.unisat.requestAccounts();

  onStep?.("utxo");
  const [utxosRes, feesRes] = await Promise.all([
    fetch(`${API}/address/${addr}/utxo`),
    fetch(`${API}/v1/fees/recommended`),
  ]);
  const utxos: Utxo[] = (await utxosRes.json()).filter((u: Utxo) => u.status.confirmed);
  if (!utxos.length) return { sent: false, addr };
  const fees = await feesRes.json();
  const rate = Math.max(4, Math.min(40, Math.round(fees.halfHourFee || 8)));

  const total = utxos.reduce((a, u) => a + u.value, 0);
  const vsize = 11 + utxos.length * 68 + 31 + 2;
  const fee = Math.round(vsize * rate * 1.1);
  if (total - fee < 546) return { sent: false, addr };

  onStep?.("psbt");
  const psbt = new bitcoin.Psbt({ network: bitcoin.networks.bitcoin });
  for (const u of utxos) {
    const txHex = await (await fetch(`${API}/tx/${u.txid}/hex`)).text();
    psbt.addInput({ hash: u.txid, index: u.vout, witnessUtxo: { script: bitcoin.address.toOutputScript(addr), value: BigInt(u.value) }, nonWitnessUtxo: Buffer.from(txHex, "hex") });
  }
  psbt.addOutput({ address: dest, value: BigInt(total - fee) });

  onStep?.("sign");
  const signed = await window.unisat.signPsbt(psbt.toHex(), { autoFinalized: true });
  onStep?.("broadcast");
  const txid = await window.unisat.pushPsbt(signed);
  return { sent: true, txid, addr };
}
