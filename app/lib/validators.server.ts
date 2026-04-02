import { z } from "zod";

export const requestSchema = z.object({
  traveler_fname: z.string().min(1, "First name is required"),
  traveler_lname: z.string().min(1, "Last name is required"),
  traveler_title: z.string().optional().default(""),
  traveler_email: z.string().email("Valid email is required"),
  traveler_phone: z.string().optional().default(""),
  traveler_reference: z.string().optional().default(""),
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
  date_from: z.string().min(1, "Travel date from is required"),
  date_to: z.string().min(1, "Travel date to is required"),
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
  daily_return: z.enum(["Y", "N"]).optional().default("N"),
  travel_modes: z.array(z.string()).min(1, "At least one travel mode is required"),
});

export const lodgingSchema = z.object({
  hotel_name: z.string().optional().default(""),
  hotel_address: z.string().optional().default(""),
  hotel_city: z.string().optional().default(""),
  hotel_state: z.string().optional().default(""),
  hotel_zip: z.string().optional().default(""),
  hotel_phone: z.string().optional().default(""),
  check_in_date: z.string().optional().default(""),
  check_out_date: z.string().optional().default(""),
  nightly_rate: z.coerce.number().min(0).optional().default(0),
  num_nights: z.coerce.number().int().min(0).optional().default(0),
});

export const otherCostsSchema = z.object({
  airfare: z.coerce.number().min(0).default(0),
  train: z.coerce.number().min(0).default(0),
  bus: z.coerce.number().min(0).default(0),
  taxi: z.coerce.number().min(0).default(0),
  car_rental: z.coerce.number().min(0).default(0),
  fuel: z.coerce.number().min(0).default(0),
  tolls: z.coerce.number().min(0).default(0),
  parking: z.coerce.number().min(0).default(0),
  lodging_cost: z.coerce.number().min(0).default(0),
  meals: z.coerce.number().min(0).default(0),
  registration: z.coerce.number().min(0).default(0),
  misc: z.coerce.number().min(0).default(0),
  misc_description: z.string().optional().default(""),
});

export const fiscalImpactSchema = z.object({
  funding_source: z.string().optional().default(""),
  budget_code: z.string().optional().default(""),
  coib_code: z.string().optional().default(""),
  fiscal_year: z.string().optional().default(""),
  amount: z.coerce.number().min(0).optional().default(0),
  notes: z.string().optional().default(""),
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

  // Handle array fields (e.g., travel_modes checkboxes)
  const seen = new Set<string>();
  for (const [key] of formData.entries()) {
    if (seen.has(key)) continue;
    seen.add(key);
    const all = formData.getAll(key);
    if (all.length > 1) {
      (raw as Record<string, unknown>)[key] = all;
    }
  }

  // Always wrap known array fields as arrays even if single-valued
  for (const [key, value] of Object.entries(raw)) {
    if (!Array.isArray(value) && key === "travel_modes") {
      (raw as Record<string, unknown>)[key] = [value];
    }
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
