import type {
  TarRequest,
  TarEvent,
  TarAdditionalTraveler,
  TarTravelMode,
  TarTravelInfo,
  TarLodging,
  TarOtherCosts,
  TarFiscalImpact,
  TarDocument,
  TarRequestFull,
} from "~/types/tar";
import type { AdminUser, Session } from "~/types/auth";

// ---------------------------------------------------------------------------
// Requests
// ---------------------------------------------------------------------------

export async function getRequest(db: D1Database, id: number): Promise<TarRequest | null> {
  return db.prepare("SELECT * FROM tar_requests WHERE id = ?").bind(id).first<TarRequest>();
}

export async function getRequestByConfirmation(
  db: D1Database,
  lname: string,
  confirmationId: string
): Promise<TarRequest | null> {
  return db
    .prepare(
      "SELECT * FROM tar_requests WHERE LOWER(traveler_lname) = LOWER(?) AND confirmation_id = ?"
    )
    .bind(lname, confirmationId)
    .first<TarRequest>();
}

export async function createRequest(
  db: D1Database,
  data: {
    tar_number: string;
    confirmation_id: string;
    traveler_fname: string;
    traveler_lname: string;
    traveler_title?: string;
    traveler_email: string;
    traveler_phone?: string;
    traveler_reference?: string;
    additional_travelers_yn?: string;
    first_time_traveler?: string;
    preparer_fname?: string;
    preparer_lname?: string;
    preparer_email?: string;
    preparer_phone?: string;
  }
): Promise<number> {
  const result = await db
    .prepare(
      `INSERT INTO tar_requests (
        tar_number, confirmation_id, traveler_fname, traveler_lname, traveler_title,
        traveler_email, traveler_phone, traveler_reference,
        additional_travelers_yn, first_time_traveler,
        preparer_fname, preparer_lname, preparer_email, preparer_phone
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      data.tar_number,
      data.confirmation_id,
      data.traveler_fname,
      data.traveler_lname,
      data.traveler_title || null,
      data.traveler_email,
      data.traveler_phone || null,
      data.traveler_reference || null,
      data.additional_travelers_yn || "N",
      data.first_time_traveler || "N",
      data.preparer_fname || null,
      data.preparer_lname || null,
      data.preparer_email || null,
      data.preparer_phone || null
    )
    .run();
  return result.meta.last_row_id;
}

export async function updatePersonnelInfo(
  db: D1Database,
  requestId: number,
  data: {
    traveler_fname: string;
    traveler_lname: string;
    traveler_title?: string;
    traveler_email: string;
    traveler_phone?: string;
    traveler_reference?: string;
    additional_travelers_yn?: string;
    first_time_traveler?: string;
    preparer_fname?: string;
    preparer_lname?: string;
    preparer_email?: string;
    preparer_phone?: string;
  }
): Promise<void> {
  await db
    .prepare(
      `UPDATE tar_requests SET
        traveler_fname = ?, traveler_lname = ?, traveler_title = ?,
        traveler_email = ?, traveler_phone = ?, traveler_reference = ?,
        additional_travelers_yn = ?, first_time_traveler = ?,
        preparer_fname = ?, preparer_lname = ?, preparer_email = ?, preparer_phone = ?,
        updated_at = datetime('now')
      WHERE id = ?`
    )
    .bind(
      data.traveler_fname,
      data.traveler_lname,
      data.traveler_title || null,
      data.traveler_email,
      data.traveler_phone || null,
      data.traveler_reference || null,
      data.additional_travelers_yn || "N",
      data.first_time_traveler || "N",
      data.preparer_fname || null,
      data.preparer_lname || null,
      data.preparer_email || null,
      data.preparer_phone || null,
      requestId
    )
    .run();
}

export async function updateRequestStatus(
  db: D1Database,
  requestId: number,
  status: string,
  statusDescription?: string
): Promise<void> {
  const submittedAt = status === "Submitted" ? ", submitted_at = datetime('now')" : "";
  await db
    .prepare(
      `UPDATE tar_requests SET status = ?, status_description = ?, updated_at = datetime('now')${submittedAt} WHERE id = ?`
    )
    .bind(status, statusDescription || null, requestId)
    .run();
}

// ---------------------------------------------------------------------------
// Requests — listing / search
// ---------------------------------------------------------------------------

export interface RequestListParams {
  status?: string;
  lname?: string;
  prepLname?: string;
  sortField?: string;
  sortDir?: "ASC" | "DESC";
  page?: number;
  pageSize?: number;
}

export interface RequestListResult {
  rows: (TarRequest & { destination: string | null; date_depart: string | null })[];
  total: number;
}

export async function listRequests(
  db: D1Database,
  params: RequestListParams
): Promise<RequestListResult> {
  const conditions: string[] = [];
  const binds: unknown[] = [];

  if (params.status) {
    conditions.push("r.status = ?");
    binds.push(params.status);
  }
  if (params.lname) {
    conditions.push("LOWER(r.traveler_lname) LIKE LOWER(?)");
    binds.push(`%${params.lname}%`);
  }
  if (params.prepLname) {
    conditions.push("LOWER(r.preparer_lname) LIKE LOWER(?)");
    binds.push(`%${params.prepLname}%`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const sortMap: Record<string, string> = {
    RQI: "r.id",
    RQR: "r.traveler_lname",
    DTE: "ti.departure_date",
    DST: "e.destination",
    STS: "r.status",
  };
  const sortCol = sortMap[params.sortField || "DTE"] || "r.updated_at";
  const sortDir = params.sortDir === "ASC" ? "ASC" : "DESC";

  const page = params.page || 1;
  const pageSize = params.pageSize || 15;
  const offset = (page - 1) * pageSize;

  const countResult = await db
    .prepare(
      `SELECT COUNT(*) as cnt FROM tar_requests r
       LEFT JOIN tar_events e ON e.request_id = r.id
       LEFT JOIN tar_travel_info ti ON ti.request_id = r.id
       ${where}`
    )
    .bind(...binds)
    .first<{ cnt: number }>();

  const rows = await db
    .prepare(
      `SELECT r.*, e.destination, ti.departure_date as date_depart
       FROM tar_requests r
       LEFT JOIN tar_events e ON e.request_id = r.id
       LEFT JOIN tar_travel_info ti ON ti.request_id = r.id
       ${where}
       ORDER BY ${sortCol} ${sortDir}
       LIMIT ? OFFSET ?`
    )
    .bind(...binds, pageSize, offset)
    .all<TarRequest & { destination: string | null; date_depart: string | null }>();

  return { rows: rows.results, total: countResult?.cnt || 0 };
}

// ---------------------------------------------------------------------------
// Event Info
// ---------------------------------------------------------------------------

export async function getEventInfo(db: D1Database, requestId: number): Promise<TarEvent | null> {
  return db
    .prepare("SELECT * FROM tar_events WHERE request_id = ?")
    .bind(requestId)
    .first<TarEvent>();
}

export async function upsertEventInfo(
  db: D1Database,
  requestId: number,
  data: Omit<TarEvent, "id" | "request_id">
): Promise<void> {
  await db
    .prepare(
      `INSERT INTO tar_events (request_id, travel_type, event_type, destination, event_date, date_from, date_to, purpose, cost, benefit, car_rental_justification)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(request_id) DO UPDATE SET
         travel_type = excluded.travel_type, event_type = excluded.event_type,
         destination = excluded.destination, event_date = excluded.event_date,
         date_from = excluded.date_from, date_to = excluded.date_to,
         purpose = excluded.purpose, cost = excluded.cost,
         benefit = excluded.benefit, car_rental_justification = excluded.car_rental_justification`
    )
    .bind(
      requestId,
      data.travel_type,
      data.event_type || null,
      data.destination,
      data.event_date || null,
      data.date_from || null,
      data.date_to || null,
      data.purpose,
      data.cost,
      data.benefit,
      data.car_rental_justification || null
    )
    .run();
}

// ---------------------------------------------------------------------------
// Travel Info
// ---------------------------------------------------------------------------

export async function getTravelInfo(
  db: D1Database,
  requestId: number
): Promise<TarTravelInfo | null> {
  return db
    .prepare("SELECT * FROM tar_travel_info WHERE request_id = ?")
    .bind(requestId)
    .first<TarTravelInfo>();
}

export async function upsertTravelInfo(
  db: D1Database,
  requestId: number,
  data: Omit<TarTravelInfo, "id" | "request_id">
): Promise<void> {
  await db
    .prepare(
      `INSERT INTO tar_travel_info (request_id, departure_date, departure_time, return_date, return_time, travel_mode, travel_cost, est_tolls, est_gas_cost, est_mileage)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(request_id) DO UPDATE SET
         departure_date = excluded.departure_date, departure_time = excluded.departure_time,
         return_date = excluded.return_date, return_time = excluded.return_time,
         travel_mode = excluded.travel_mode, travel_cost = excluded.travel_cost,
         est_tolls = excluded.est_tolls, est_gas_cost = excluded.est_gas_cost,
         est_mileage = excluded.est_mileage`
    )
    .bind(
      requestId,
      data.departure_date,
      data.departure_time || null,
      data.return_date,
      data.return_time || null,
      data.travel_mode || null,
      data.travel_cost || 0,
      data.est_tolls || 0,
      data.est_gas_cost || 0,
      data.est_mileage || 0
    )
    .run();
}

// ---------------------------------------------------------------------------
// Travel Modes
// ---------------------------------------------------------------------------

export async function getTravelModes(
  db: D1Database,
  requestId: number
): Promise<TarTravelMode[]> {
  const result = await db
    .prepare("SELECT * FROM tar_travel_modes WHERE request_id = ?")
    .bind(requestId)
    .all<TarTravelMode>();
  return result.results;
}

export async function replaceTravelModes(
  db: D1Database,
  requestId: number,
  modes: { mode_type: string; details?: string }[]
): Promise<void> {
  await db.prepare("DELETE FROM tar_travel_modes WHERE request_id = ?").bind(requestId).run();
  for (const mode of modes) {
    await db
      .prepare("INSERT INTO tar_travel_modes (request_id, mode_type, details) VALUES (?, ?, ?)")
      .bind(requestId, mode.mode_type, mode.details || null)
      .run();
  }
}

// ---------------------------------------------------------------------------
// Lodging
// ---------------------------------------------------------------------------

export async function getLodging(db: D1Database, requestId: number): Promise<TarLodging | null> {
  return db
    .prepare("SELECT * FROM tar_lodging WHERE request_id = ?")
    .bind(requestId)
    .first<TarLodging>();
}

export async function upsertLodging(
  db: D1Database,
  requestId: number,
  data: Omit<TarLodging, "id" | "request_id">
): Promise<void> {
  await db
    .prepare(
      `INSERT INTO tar_lodging (request_id, lodging_type, hotel_name, hotel_phone, nightly_rate, num_rooms, num_nights, gsa_per_diem_rate)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(request_id) DO UPDATE SET
         lodging_type = excluded.lodging_type, hotel_name = excluded.hotel_name,
         hotel_phone = excluded.hotel_phone, nightly_rate = excluded.nightly_rate,
         num_rooms = excluded.num_rooms, num_nights = excluded.num_nights,
         gsa_per_diem_rate = excluded.gsa_per_diem_rate`
    )
    .bind(
      requestId,
      data.lodging_type || "HT",
      data.hotel_name || null,
      data.hotel_phone || null,
      data.nightly_rate || null,
      data.num_rooms || 1,
      data.num_nights || null,
      data.gsa_per_diem_rate || null
    )
    .run();
}

// ---------------------------------------------------------------------------
// Other Costs
// ---------------------------------------------------------------------------

export async function getOtherCosts(
  db: D1Database,
  requestId: number
): Promise<TarOtherCosts | null> {
  return db
    .prepare("SELECT * FROM tar_other_costs WHERE request_id = ?")
    .bind(requestId)
    .first<TarOtherCosts>();
}

export async function upsertOtherCosts(
  db: D1Database,
  requestId: number,
  data: { car_rental: number; meals: number; ground_transportation: number; other_cost: number; other_description?: string }
): Promise<void> {
  const total = (data.car_rental || 0) + (data.meals || 0) + (data.ground_transportation || 0) + (data.other_cost || 0);

  await db
    .prepare(
      `INSERT INTO tar_other_costs (request_id, car_rental, meals, ground_transportation, other_cost, other_description, total)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(request_id) DO UPDATE SET
         car_rental = excluded.car_rental, meals = excluded.meals,
         ground_transportation = excluded.ground_transportation,
         other_cost = excluded.other_cost, other_description = excluded.other_description,
         total = excluded.total`
    )
    .bind(
      requestId,
      data.car_rental,
      data.meals,
      data.ground_transportation,
      data.other_cost,
      data.other_description || null,
      total
    )
    .run();
}

// ---------------------------------------------------------------------------
// Fiscal Impact
// ---------------------------------------------------------------------------

export async function getFiscalImpact(
  db: D1Database,
  requestId: number
): Promise<TarFiscalImpact | null> {
  return db
    .prepare("SELECT * FROM tar_fiscal_impact WHERE request_id = ?")
    .bind(requestId)
    .first<TarFiscalImpact>();
}

export async function upsertFiscalImpact(
  db: D1Database,
  requestId: number,
  data: Omit<TarFiscalImpact, "id" | "request_id" | "budget_code" | "coib_code" | "fiscal_year" | "amount" | "notes">
): Promise<void> {
  await db
    .prepare(
      `INSERT INTO tar_fiscal_impact (request_id, enterprise_account, rental_company_name, payment_method, cardholder_name, card_last_four, funding_source, grant_name, budget_line_travel, budget_line_backfill, initial_cost_born_by_dept, dept_time, guest_speaker)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(request_id) DO UPDATE SET
         enterprise_account = excluded.enterprise_account, rental_company_name = excluded.rental_company_name,
         payment_method = excluded.payment_method, cardholder_name = excluded.cardholder_name,
         card_last_four = excluded.card_last_four, funding_source = excluded.funding_source,
         grant_name = excluded.grant_name, budget_line_travel = excluded.budget_line_travel,
         budget_line_backfill = excluded.budget_line_backfill, initial_cost_born_by_dept = excluded.initial_cost_born_by_dept,
         dept_time = excluded.dept_time, guest_speaker = excluded.guest_speaker`
    )
    .bind(
      requestId,
      data.enterprise_account || "Y",
      data.rental_company_name || null,
      data.payment_method || null,
      data.cardholder_name || null,
      data.card_last_four || null,
      data.funding_source || null,
      data.grant_name || null,
      data.budget_line_travel || null,
      data.budget_line_backfill || null,
      data.initial_cost_born_by_dept || null,
      data.dept_time || "Y",
      data.guest_speaker || "N"
    )
    .run();
}

// ---------------------------------------------------------------------------
// Documents
// ---------------------------------------------------------------------------

export async function getDocuments(db: D1Database, requestId: number): Promise<TarDocument[]> {
  const result = await db
    .prepare("SELECT * FROM tar_documents WHERE request_id = ? ORDER BY uploaded_at DESC")
    .bind(requestId)
    .all<TarDocument>();
  return result.results;
}

export async function addDocument(
  db: D1Database,
  requestId: number,
  data: { doc_name: string; doc_type?: string; r2_key?: string }
): Promise<number> {
  const result = await db
    .prepare(
      "INSERT INTO tar_documents (request_id, doc_name, doc_type, r2_key) VALUES (?, ?, ?, ?)"
    )
    .bind(requestId, data.doc_name, data.doc_type || null, data.r2_key || null)
    .run();
  return result.meta.last_row_id;
}

export async function deleteDocument(db: D1Database, docId: number): Promise<void> {
  await db.prepare("DELETE FROM tar_documents WHERE id = ?").bind(docId).run();
}

export async function getDocument(db: D1Database, docId: number): Promise<TarDocument | null> {
  return db.prepare("SELECT * FROM tar_documents WHERE id = ?").bind(docId).first<TarDocument>();
}

// ---------------------------------------------------------------------------
// Additional Travelers
// ---------------------------------------------------------------------------

export async function getAdditionalTravelers(
  db: D1Database,
  requestId: number
): Promise<TarAdditionalTraveler[]> {
  const result = await db
    .prepare("SELECT * FROM tar_additional_travelers WHERE request_id = ? ORDER BY lname, fname")
    .bind(requestId)
    .all<TarAdditionalTraveler>();
  return result.results;
}

export async function addAdditionalTraveler(
  db: D1Database,
  requestId: number,
  data: { fname: string; lname: string; title?: string; email?: string; phone?: string }
): Promise<number> {
  const result = await db
    .prepare(
      "INSERT INTO tar_additional_travelers (request_id, fname, lname, title, email, phone) VALUES (?, ?, ?, ?, ?, ?)"
    )
    .bind(
      requestId,
      data.fname,
      data.lname,
      data.title || null,
      data.email || null,
      data.phone || null
    )
    .run();
  return result.meta.last_row_id;
}

export async function updateAdditionalTraveler(
  db: D1Database,
  travelerId: number,
  data: { fname: string; lname: string; title?: string; email?: string; phone?: string }
): Promise<void> {
  await db
    .prepare(
      "UPDATE tar_additional_travelers SET fname = ?, lname = ?, title = ?, email = ?, phone = ? WHERE id = ?"
    )
    .bind(data.fname, data.lname, data.title || null, data.email || null, data.phone || null, travelerId)
    .run();
}

export async function deleteAdditionalTraveler(db: D1Database, travelerId: number): Promise<void> {
  await db.prepare("DELETE FROM tar_additional_travelers WHERE id = ?").bind(travelerId).run();
}

// ---------------------------------------------------------------------------
// Full Request (all sections)
// ---------------------------------------------------------------------------

export async function getFullRequest(
  db: D1Database,
  requestId: number
): Promise<TarRequestFull | null> {
  const request = await getRequest(db, requestId);
  if (!request) return null;

  const [event, travelInfo, travelModes, lodging, otherCosts, fiscalImpact, documents, additionalTravelers] =
    await Promise.all([
      getEventInfo(db, requestId),
      getTravelInfo(db, requestId),
      getTravelModes(db, requestId),
      getLodging(db, requestId),
      getOtherCosts(db, requestId),
      getFiscalImpact(db, requestId),
      getDocuments(db, requestId),
      getAdditionalTravelers(db, requestId),
    ]);

  return {
    request,
    event,
    travelInfo,
    travelModes,
    lodging,
    otherCosts,
    fiscalImpact,
    documents,
    additionalTravelers,
  };
}

// ---------------------------------------------------------------------------
// Admin Users
// ---------------------------------------------------------------------------

export async function getAdminByUsername(
  db: D1Database,
  username: string
): Promise<AdminUser | null> {
  return db
    .prepare("SELECT * FROM admin_users WHERE username = ?")
    .bind(username)
    .first<AdminUser>();
}

// ---------------------------------------------------------------------------
// Sessions
// ---------------------------------------------------------------------------

export async function createSession(
  db: D1Database,
  data: { id: string; user_type: string; user_id: number; role?: string; data?: string }
): Promise<void> {
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  await db
    .prepare(
      "INSERT INTO sessions (id, user_type, user_id, role, data, expires_at) VALUES (?, ?, ?, ?, ?, ?)"
    )
    .bind(data.id, data.user_type, data.user_id, data.role || null, data.data || null, expiresAt)
    .run();
}

export async function getSession(db: D1Database, sessionId: string): Promise<Session | null> {
  const session = await db
    .prepare("SELECT * FROM sessions WHERE id = ? AND expires_at > datetime('now')")
    .bind(sessionId)
    .first<Session>();
  return session;
}

export async function deleteSession(db: D1Database, sessionId: string): Promise<void> {
  await db.prepare("DELETE FROM sessions WHERE id = ?").bind(sessionId).run();
}

export async function deleteExpiredSessions(db: D1Database): Promise<void> {
  await db.prepare("DELETE FROM sessions WHERE expires_at <= datetime('now')").run();
}
