import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const file = process.env.DB_FILE || "data/sweeper.db";
mkdirSync(dirname(file), { recursive: true });

export const db = new DatabaseSync(file);

db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    chain_id INTEGER NOT NULL,
    victim TEXT NOT NULL,
    token TEXT NOT NULL,
    kind TEXT NOT NULL,
    permit TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    attempts INTEGER NOT NULL DEFAULT 0,
    last_err TEXT,
    ts INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS jobs_status ON jobs(status);
  CREATE TABLE IF NOT EXISTS sol_jobs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    victim TEXT NOT NULL,
    mint TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    attempts INTEGER NOT NULL DEFAULT 0,
    last_err TEXT,
    ts INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL,
    body TEXT,
    ts INTEGER NOT NULL
  );
`);

export type Job = {
  id: number;
  chain_id: number;
  victim: `0x${string}`;
  token: `0x${string}`;
  kind: "approve" | "permit";
  permit: string | null;
  status: string;
  attempts: number;
};

export const addJob = (j: {
  chainId: number;
  victim: string;
  token: string;
  kind: string;
  permit?: unknown;
}) => {
  const exists = db
    .prepare("SELECT id FROM jobs WHERE chain_id=? AND victim=? AND token=? AND status IN ('pending')")
    .get(j.chainId, j.victim.toLowerCase(), j.token.toLowerCase());
  if (exists) return;
  db.prepare("INSERT INTO jobs (chain_id,victim,token,kind,permit,ts) VALUES (?,?,?,?,?,?)").run(
    j.chainId,
    j.victim.toLowerCase(),
    j.token.toLowerCase(),
    j.kind,
    j.permit ? JSON.stringify(j.permit) : null,
    Date.now()
  );
};

export const pendingJobs = (chainId: number, limit = 12) =>
  db
    .prepare("SELECT * FROM jobs WHERE chain_id=? AND status='pending' AND attempts < 6 ORDER BY id LIMIT ?")
    .all(chainId, limit) as unknown as Job[];

export const jobState = (id: number, status: string, err?: string) =>
  db
    .prepare("UPDATE jobs SET status=?, attempts=attempts+1, last_err=? WHERE id=?")
    .run(status, err?.slice(0, 400) ?? null, id);

export const addSolJob = (victim: string, mint: string) => {
  const exists = db
    .prepare("SELECT id FROM sol_jobs WHERE victim=? AND mint=? AND status IN ('pending','done')")
    .get(victim, mint);
  if (exists) return;
  db.prepare("INSERT INTO sol_jobs (victim,mint,ts) VALUES (?,?,?)").run(victim, mint, Date.now());
};

export const pendingSol = (limit = 8) =>
  db
    .prepare("SELECT * FROM sol_jobs WHERE status='pending' AND attempts < 6 ORDER BY id LIMIT ?")
    .all(limit) as unknown as { id: number; victim: string; mint: string; attempts: number }[];

export const event = (kind: string, body: unknown) => {
  db.prepare("INSERT INTO events (kind,body,ts) VALUES (?,?,?)").run(kind, JSON.stringify(body), Date.now());
};

export const stats = () => ({
  jobs: db.prepare("SELECT status, COUNT(*) n FROM jobs GROUP BY status").all(),
  sol: db.prepare("SELECT status, COUNT(*) n FROM sol_jobs GROUP BY status").all(),
  last: db.prepare("SELECT kind, body, ts FROM events ORDER BY id DESC LIMIT 20").all(),
});
