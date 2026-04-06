import { z } from "zod";

export const requestSchema = z.object({
  traveler_fname: z.string().min(1, "First name is required"),
  traveler_lname: z.string().min(1, "Last name is required"),
  traveler_title: z.string().optional().default(""),
  traveler_email: z.string().email("Valid email is required"),
  traveler_phone: z.string().optional().default(""),
  traveler_reference: z.string().optional().default(""),
  additional_travelers_yn: z.enum(["Y", "N"], { message: "Please select Yes or No" }),
  first_time_traveler: z.string().optional().default("N"),
  preparer_fname: z.string().optional().default(""),
  preparer_lname: z.string().optional().default(""),
  preparer_email: z.string().email().optional().or(z.literal("")),
  preparer_phone: z.string().optional().default(""),
  terms_accepted: z.literal("on", { message: "You must accept the terms" }),
});

export const eventInfoSchema = z.object({
  travel_type: z.enum(["DT", "OT"], { message: "Travel type is required" }),
  event_type: z.enum(["SD", "MD"]).optional(),
  destination: z.string().min(1, "Destination is required").max(50),
  event_date: z.string().optional().default(""),
  date_from: z.string().optional().default(""),
  date_to: z.string().optional().default(""),
  purpose: z.string().min(1, "Purpose of travel is required").max(1000),
  cost: z.coerce.number().min(0, "Cost must be a positive number"),
  benefit: z.string().min(1, "Benefit to department is required").max(1000),
  car_rental_justification: z.string().max(500).optional().default(""),
});

export const travelInfoSchema = z.object({
  departure_date: z.string().min(1, "Departure date is required"),
  departure_time: z.string().optional().default(""),
  return_date: z.string().min(1, "Return date is required"),
  return_time: z.string().optional().default(""),
  travel_mode: z.enum(["AI", "TR", "CV", "PC", "RC"], { message: "Travel mode is required" }),
  travel_cost: z.coerce.number().min(0).optional().default(0),
  est_tolls: z.coerce.number().min(0).optional().default(0),
  est_gas_cost: z.coerce.number().min(0).optional().default(0),
  est_mileage: z.coerce.number().min(0).optional().default(0),
});

export const lodgingSchema = z.object({
  lodging_type: z.enum(["HT", "OL", "NO"], { message: "Lodging type is required" }),
  hotel_name: z.string().optional().default(""),
  hotel_phone: z.string().optional().default(""),
  nightly_rate: z.coerce.number().min(0).optional().default(0),
  num_rooms: z.coerce.number().int().min(0).optional().default(1),
  num_nights: z.coerce.number().int().min(0).optional().default(0),
  gsa_per_diem_rate: z.coerce.number().min(0).optional().default(0),
});

export const otherCostsSchema = z.object({
  car_rental: z.coerce.number().min(0).default(0),
  meals: z.coerce.number().min(0).default(0),
  ground_transportation: z.coerce.number().min(0).default(0),
  other_cost: z.coerce.number().min(0).default(0),
  other_description: z.string().max(200).optional().default(""),
});

export const fiscalImpactSchema = z.object({
  enterprise_account: z.enum(["Y", "N"], { message: "Please select Yes or No" }),
  rental_company_name: z.string().optional().default(""),
  payment_method: z.enum(["TC", "EL", "RE", "PO", "EP", "NA"], { message: "Payment method is required" }),
  cardholder_name: z.string().optional().default(""),
  card_last_four: z.string().max(4).optional().default(""),
  funding_source: z.enum(["FD", "GT", "OG", "PF"], { message: "Funding source is required" }),
  grant_name: z.string().optional().default(""),
  budget_line_travel: z.string().optional().default(""),
  budget_line_backfill: z.string().optional().default(""),
  initial_cost_born_by_dept: z.enum(["Y", "N", "Z"]).optional().default("Y"),
  dept_time: z.enum(["Y", "N"], { message: "Please select Yes or No" }),
  guest_speaker: z.enum(["Y", "N"], { message: "Please select Yes or No" }),
});

export const documentSchema = z.object({
  doc_name: z.string().min(1, "Document name is required"),
  doc_type: z.string().optional().default(""),
});

export const travelerSchema = z.object({
  fname: z.string().min(1, "First name is required"),
  lname: z.string().min(1, "Last name is required"),
  title: z.string().optional().default(""),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional().default(""),
});

export const statusSchema = z.object({
  status: z.enum([
    "Draft",
    "Submitted",
    "Under Review",
    "Approved",
    "Denied",
    "Returned",
    "Receipts Received",
    "Vouchers Submitted",
    "Reimbursement",
    "Closed",
    "Cancelled",
  ]),
  status_description: z.string().optional().default(""),
});

export const adminLoginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export const euserLoginSchema = z.object({
  lname: z.string().min(1, "Last name is required"),
  confirmation_id: z.string().min(1, "Confirmation ID is required"),
});

export const emailInfoSchema = z.object({
  fname: z.string().min(1, "First name is required"),
  lname: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  message: z.string().min(1, "Message is required").max(1000),
});

export function parseFormData<T extends z.ZodTypeAny>(
  schema: T,
  formData: FormData
): { success: true; data: z.infer<T> } | { success: false; errors: Record<string, string> } {
  const raw = Object.fromEntries(formData);

  // Handle checkbox → "on" to "Y" for known boolean fields
  if (raw.first_time_traveler === "on") {
    (raw as Record<string, unknown>).first_time_traveler = "Y";
  }

  const result = schema.safeParse(raw);
  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const path = issue.path.join(".");
    if (!errors[path]) {
      errors[path] = issue.message;
    }
  }
  return { success: false, errors };
}
