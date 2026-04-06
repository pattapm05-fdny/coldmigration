-- Migration: Apply feedback v1 changes to match original ColdFusion app

-- tar_requests: add additional_travelers_yn and first_time_traveler
ALTER TABLE tar_requests ADD COLUMN additional_travelers_yn TEXT DEFAULT 'N';
ALTER TABLE tar_requests ADD COLUMN first_time_traveler TEXT DEFAULT 'N';

-- tar_travel_info: add mode-specific cost fields, remove daily_return later (keep column, stop using)
ALTER TABLE tar_travel_info ADD COLUMN travel_mode TEXT;
ALTER TABLE tar_travel_info ADD COLUMN travel_cost REAL DEFAULT 0;
ALTER TABLE tar_travel_info ADD COLUMN est_tolls REAL DEFAULT 0;
ALTER TABLE tar_travel_info ADD COLUMN est_gas_cost REAL DEFAULT 0;
ALTER TABLE tar_travel_info ADD COLUMN est_mileage REAL DEFAULT 0;

-- tar_lodging: add lodging_type, num_rooms, gsa_per_diem_rate
ALTER TABLE tar_lodging ADD COLUMN lodging_type TEXT DEFAULT 'HT';
ALTER TABLE tar_lodging ADD COLUMN num_rooms INTEGER DEFAULT 1;
ALTER TABLE tar_lodging ADD COLUMN gsa_per_diem_rate REAL DEFAULT 0;

-- tar_other_costs: add ground_transportation (keep old columns for backward compat, stop using extras)
ALTER TABLE tar_other_costs ADD COLUMN ground_transportation REAL DEFAULT 0;
ALTER TABLE tar_other_costs ADD COLUMN other_cost REAL DEFAULT 0;
ALTER TABLE tar_other_costs ADD COLUMN other_description TEXT;

-- tar_fiscal_impact: add all missing fields from original
ALTER TABLE tar_fiscal_impact ADD COLUMN enterprise_account TEXT DEFAULT 'Y';
ALTER TABLE tar_fiscal_impact ADD COLUMN rental_company_name TEXT;
ALTER TABLE tar_fiscal_impact ADD COLUMN payment_method TEXT;
ALTER TABLE tar_fiscal_impact ADD COLUMN cardholder_name TEXT;
ALTER TABLE tar_fiscal_impact ADD COLUMN card_last_four TEXT;
ALTER TABLE tar_fiscal_impact ADD COLUMN grant_name TEXT;
ALTER TABLE tar_fiscal_impact ADD COLUMN budget_line_travel TEXT;
ALTER TABLE tar_fiscal_impact ADD COLUMN budget_line_backfill TEXT;
ALTER TABLE tar_fiscal_impact ADD COLUMN initial_cost_born_by_dept TEXT;
ALTER TABLE tar_fiscal_impact ADD COLUMN dept_time TEXT DEFAULT 'Y';
ALTER TABLE tar_fiscal_impact ADD COLUMN guest_speaker TEXT DEFAULT 'N';
