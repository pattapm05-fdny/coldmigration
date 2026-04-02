export function generateConfirmationId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  for (const byte of bytes) {
    result += chars[byte % chars.length];
  }
  return result;
}

export async function generateTarNumber(db: D1Database): Promise<string> {
  const year = new Date().getFullYear();
  const prefix = `TAR-${year}-`;

  const row = await db
    .prepare("SELECT tar_number FROM tar_requests WHERE tar_number LIKE ? ORDER BY id DESC LIMIT 1")
    .bind(`${prefix}%`)
    .first<{ tar_number: string }>();

  let nextNum = 1;
  if (row?.tar_number) {
    const parts = row.tar_number.split("-");
    const lastNum = parseInt(parts[2], 10);
    if (!isNaN(lastNum)) {
      nextNum = lastNum + 1;
    }
  }

  return `${prefix}${String(nextNum).padStart(4, "0")}`;
}
