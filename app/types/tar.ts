export interface TarRequest {
  id: number;
  tar_number: string | null;
  confirmation_id: string;
  status: string;
  status_description: string | null;
  traveler_fname: string;
  traveler_lname: string;
  traveler_title: string | null;
  traveler_email: string;
  traveler_phone: string | null;
  traveler_reference: string | null;
  preparer_fname: string | null;
  preparer_lname: string | null;
  preparer_email: string | null;
  preparer_phone: string | null;
  additional_travelers_yn: string | null;
  first_time_traveler: string | null;
  created_at: string;
  updated_at: string;
  submitted_at: string | null;
}

export interface TarEvent {
  id: number;
  request_id: number;
  travel_type: string | null;
  event_type: string | null;
  destination: string | null;
  event_date: string | null;
  date_from: string | null;
  date_to: string | null;
  purpose: string | null;
  cost: number | null;
  benefit: string | null;
  car_rental_justification: string | null;
}

export interface TarAdditionalTraveler {
  id: number;
  request_id: number;
  fname: string;
  lname: string;
  title: string | null;
  email: string | null;
  phone: string | null;
}

export interface TarTravelMode {
  id: number;
  request_id: number;
  mode_type: string;
  details: string | null;
}

export interface TarTravelInfo {
  id: number;
  request_id: number;
  departure_date: string | null;
  departure_time: string | null;
  return_date: string | null;
  return_time: string | null;
  daily_return: string | null;
  travel_mode: string | null;
  travel_cost: number | null;
  est_tolls: number | null;
  est_gas_cost: number | null;
  est_mileage: number | null;
}

export interface TarLodging {
  id: number;
  request_id: number;
  lodging_type: string | null;
  hotel_name: string | null;
  hotel_address: string | null;
  hotel_city: string | null;
  hotel_state: string | null;
  hotel_zip: string | null;
  hotel_phone: string | null;
  check_in_date: string | null;
  check_out_date: string | null;
  nightly_rate: number | null;
  num_nights: number | null;
  num_rooms: number | null;
  gsa_per_diem_rate: number | null;
}

export interface TarOtherCosts {
  id: number;
  request_id: number;
  car_rental: number;
  meals: number;
  ground_transportation: number;
  other_cost: number;
  other_description: string | null;
  // legacy fields kept in DB but not used in new forms
  airfare: number;
  train: number;
  bus: number;
  taxi: number;
  fuel: number;
  tolls: number;
  parking: number;
  lodging_cost: number;
  registration: number;
  misc: number;
  misc_description: string | null;
  total: number;
}

export interface TarFiscalImpact {
  id: number;
  request_id: number;
  enterprise_account: string | null;
  rental_company_name: string | null;
  payment_method: string | null;
  cardholder_name: string | null;
  card_last_four: string | null;
  funding_source: string | null;
  grant_name: string | null;
  budget_line_travel: string | null;
  budget_line_backfill: string | null;
  initial_cost_born_by_dept: string | null;
  dept_time: string | null;
  guest_speaker: string | null;
  // legacy fields kept in DB
  budget_code: string | null;
  coib_code: string | null;
  fiscal_year: string | null;
  amount: number | null;
  notes: string | null;
}

export interface TarDocument {
  id: number;
  request_id: number;
  doc_name: string;
  doc_type: string | null;
  r2_key: string | null;
  uploaded_at: string;
}

export interface TarRequestFull {
  request: TarRequest;
  event: TarEvent | null;
  travelInfo: TarTravelInfo | null;
  travelModes: TarTravelMode[];
  lodging: TarLodging | null;
  otherCosts: TarOtherCosts | null;
  fiscalImpact: TarFiscalImpact | null;
  documents: TarDocument[];
  additionalTravelers: TarAdditionalTraveler[];
}
