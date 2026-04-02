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
}

export interface TarLodging {
  id: number;
  request_id: number;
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
}

export interface TarOtherCosts {
  id: number;
  request_id: number;
  airfare: number;
  train: number;
  bus: number;
  taxi: number;
  car_rental: number;
  fuel: number;
  tolls: number;
  parking: number;
  lodging_cost: number;
  meals: number;
  registration: number;
  misc: number;
  misc_description: string | null;
  total: number;
}

export interface TarFiscalImpact {
  id: number;
  request_id: number;
  funding_source: string | null;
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
