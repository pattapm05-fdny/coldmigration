# Feedback v1 Changes — 2026-04-06

## DB Migration (db/migrations/0002_feedback_v1.sql)
- Added additional_travelers_yn, first_time_traveler to tar_requests
- Added travel_mode, travel_cost, est_tolls, est_gas_cost, est_mileage to tar_travel_info
- Added lodging_type, num_rooms, gsa_per_diem_rate to tar_lodging
- Added ground_transportation, other_cost, other_description to tar_other_costs
- Added 11 new columns to tar_fiscal_impact

## Personnel Form
- Added "Additional Travelers?" Y/N radio (required)
- Added "First Time Traveler" checkbox with W9 note
- Added "Copy preparer info" checkbox that auto-fills preparer fields
- Added Preparer Contact E-Mail field

## Event Info
- Date range (From/To) only shows for multi-day overnight events
- Day trips show only Event Date

## Travel Info
- Changed from checkboxes (multi) to radio buttons (single select)
- 5 modes: Airline, Train, City Vehicle, Personal Car, Rental Car
- Conditional sub-fields: Travel Cost (Air/Train/Rental), Tolls+Gas (City Vehicle), Tolls+Mileage (Personal Car)
- Removed "Daily Return?" field

## Lodging
- Added Lodging Type radio: Hotel / Other Lodging / None
- Added # of Rooms, GSA Per Diem Rate, Total Cost calculation
- Renamed Nightly Rate to Cost Per Room
- Removed Address, Check-in/Check-out dates

## Other Costs (now "Supplemental Accommodations")
- Simplified to 4 fields: Car Rental, Meals, Ground Transportation, Other
- Added 200-char description textarea
- Removed 8 extra fields (Airfare, Train, Bus, Taxi, Fuel, Tolls, Parking, Registration)

## Fiscal Impact (complete rebuild)
- FDNY Accounts: Enterprise Account Y/N, conditional Car Rental Company
- Payment Method: 6 options, conditional Cardholder Name + Last 4 Digits
- Funding Source: 4 options (FDNY, Grants, Other Govt, Private), conditional Grant/Budget fields
- Initial Cost Born by Dept: Y/N/Z (conditional on non-FDNY funding)
- Attendance on Department Time: Y/N
- Guest Speaker: Y/N

## Backend
- Updated types, validators, DB functions, route handlers
- Title changed to "Travel Approval Request System - v2 (Feedback 1)"

## Still Pending
- User login flow (show all requests by user)
- Email notifications
- Oracle database migration
