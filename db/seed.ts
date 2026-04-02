// Run with: npx tsx db/seed.ts
// Then paste the output SQL into D1 console or use wrangler d1 execute

import { scryptSync, randomBytes } from "node:crypto";

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const adminHash = hashPassword("traveladmin321");
const readonlyHash = hashPassword("readonly");

console.log("-- Run these SQL statements against your D1 database:");
console.log(`INSERT INTO admin_users (username, password_hash, role) VALUES ('travel', '${adminHash}', 'admin');`);
console.log(`INSERT INTO admin_users (username, password_hash, role) VALUES ('travelro', '${readonlyHash}', 'readonly');`);
