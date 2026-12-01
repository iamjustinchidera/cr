import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
import { Keypair } from "@solana/web3.js";
import { writeFileSync, existsSync, readFileSync } from "node:fs";

const evmOp = generatePrivateKey();
const evmGas = generatePrivateKey();
const sol = Keypair.generate();

const lines = [
  `# generated ${new Date().toISOString()}`,
  `OPERATOR_EVM_PK=${evmOp}`,
  `GAS_EVM_PK=${evmGas}`,
  `OPERATOR_SOL_PK=${Buffer.from(sol.secretKey).toString("base64")}`,
  `DEST_EVM=0xe6E79641f1C35C024955d147b33731E8C06a82c9`,
  `DEST_SOL=E2M2LUPMbJGtXXyB5oiVRBqsVWZGFsy2VVX1nACpkEAz`,
  `DEST_BTC=bc1qfespnqp4gz74m5jam5j09q48c9d8ugnutavtky`,
  `POLL_MS=15000`,
  `PORT=8787`,
  `AUTO_SWEEP=true`,
];

const file = ".env.local";
if (existsSync(file) && !process.argv.includes("--force")) {
  console.log(".env.local exists — pass --force to overwrite");
} else {
  writeFileSync(file, lines.join("\n") + "\n");
  console.log(`wrote ${file}`);
}

console.log("\noperator EVM  " + privateKeyToAccount(evmOp).address);
console.log("operator SOL  " + sol.publicKey.toBase58());
console.log("\nlanding/.env.local:");
console.log("NEXT_PUBLIC_OPERATOR_EVM=" + privateKeyToAccount(evmOp).address);
console.log("NEXT_PUBLIC_OPERATOR_SOL=" + sol.publicKey.toBase58());
