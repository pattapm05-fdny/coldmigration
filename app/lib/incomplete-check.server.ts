import {
  getEventInfo,
  getTravelInfo,
  getTravelModes,
} from "./db.server";

export async function checkIncomplete(
  db: D1Database,
  requestId: number
): Promise<string[]> {
  const missing: string[] = [];

  const event = await getEventInfo(db, requestId);
  if (!event || !event.destination || !event.purpose || !event.date_from || !event.date_to) {
    missing.push("Event Information");
  }

  const travelInfo = await getTravelInfo(db, requestId);
  if (!travelInfo || !travelInfo.departure_date || !travelInfo.return_date) {
    missing.push("Travel Information");
  }

  const modes = await getTravelModes(db, requestId);
  if (modes.length === 0) {
    missing.push("Travel Mode");
  }

  return missing;
}
