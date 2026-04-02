-- Dummy data: Hollywood actors, football players, celebrities
-- Travel to games, award ceremonies, conferences

-- ============================================================
-- Requests
-- ============================================================

INSERT INTO tar_requests (id, tar_number, confirmation_id, status, status_description, traveler_fname, traveler_lname, traveler_title, traveler_email, traveler_phone, traveler_reference, preparer_fname, preparer_lname, preparer_email, preparer_phone, created_at, updated_at, submitted_at) VALUES
(10, 'TAR-2026-010', 'CONF-A1B2C3', 'Submitted', NULL, 'Tom', 'Hanks', 'Senior Advisor', 'tom.hanks@example.com', '212-555-0101', 'SAG-4412', 'Rita', 'Wilson', 'rita.wilson@example.com', '212-555-0102', '2026-03-10 09:00:00', '2026-03-15 14:30:00', '2026-03-15 14:30:00'),
(11, 'TAR-2026-011', 'CONF-D4E5F6', 'Approved', 'Approved by Commissioner', 'Patrick', 'Mahomes', 'Deputy Chief', 'patrick.mahomes@example.com', '212-555-0201', 'NFL-8821', 'Brittany', 'Mahomes', 'brittany.mahomes@example.com', '212-555-0202', '2026-03-05 10:15:00', '2026-03-12 11:00:00', '2026-03-08 16:00:00'),
(12, 'TAR-2026-012', 'CONF-G7H8I9', 'Under Review', NULL, 'Margot', 'Robbie', 'Battalion Chief', 'margot.robbie@example.com', '212-555-0301', 'ACT-7733', 'Tom', 'Ackerley', 'tom.ackerley@example.com', '212-555-0302', '2026-03-18 08:30:00', '2026-03-20 10:00:00', '2026-03-20 10:00:00'),
(13, 'TAR-2026-013', 'CONF-J1K2L3', 'Denied', 'Budget constraints - travel freeze in effect', 'Travis', 'Kelce', 'Captain', 'travis.kelce@example.com', '212-555-0401', 'NFL-5509', 'Jason', 'Kelce', 'jason.kelce@example.com', '212-555-0402', '2026-03-01 11:00:00', '2026-03-10 09:00:00', '2026-03-05 12:00:00'),
(14, 'TAR-2026-014', 'CONF-M4N5O6', 'Submitted', NULL, 'Beyonce', 'Knowles', 'Director', 'beyonce.knowles@example.com', '212-555-0501', 'MUS-3310', 'Tina', 'Knowles', 'tina.knowles@example.com', '212-555-0502', '2026-03-20 14:00:00', '2026-03-25 09:30:00', '2026-03-25 09:30:00'),
(15, 'TAR-2026-015', 'CONF-P7Q8R9', 'Returned', 'Trip completed, awaiting receipts', 'Josh', 'Allen', 'Lieutenant', 'josh.allen@example.com', '212-555-0601', 'NFL-1177', 'Hailee', 'Steinfeld', 'hailee.steinfeld@example.com', '212-555-0602', '2026-02-15 09:00:00', '2026-03-28 16:00:00', '2026-02-20 10:00:00'),
(16, 'TAR-2026-016', 'CONF-S1T2U3', 'Receipts Received', NULL, 'Leonardo', 'DiCaprio', 'Assistant Commissioner', 'leonardo.dicaprio@example.com', '212-555-0701', 'ENV-2244', 'Tobey', 'Maguire', 'tobey.maguire@example.com', '212-555-0702', '2026-02-01 10:00:00', '2026-03-25 14:00:00', '2026-02-05 11:00:00'),
(17, 'TAR-2026-017', 'CONF-V4W5X6', 'Draft', NULL, 'Lamar', 'Jackson', 'Firefighter', 'lamar.jackson@example.com', '212-555-0801', 'NFL-0088', NULL, NULL, NULL, NULL, '2026-03-28 15:00:00', '2026-03-28 15:00:00', NULL),
(18, 'TAR-2026-018', 'CONF-Y7Z8A1', 'Closed', 'Reimbursement complete', 'Scarlett', 'Johansson', 'Deputy Commissioner', 'scarlett.johansson@example.com', '212-555-0901', 'SAG-1199', 'Colin', 'Jost', 'colin.jost@example.com', '212-555-0902', '2026-01-10 08:00:00', '2026-03-20 17:00:00', '2026-01-15 09:00:00'),
(19, 'TAR-2026-019', 'CONF-B2C3D4', 'Vouchers Submitted', NULL, 'Aaron', 'Rodgers', 'Captain', 'aaron.rodgers@example.com', '212-555-1001', 'NFL-1212', 'Randall', 'Cobb', 'randall.cobb@example.com', '212-555-1002', '2026-02-10 12:00:00', '2026-03-22 10:00:00', '2026-02-14 08:00:00'),
(20, 'TAR-2026-020', 'CONF-E5F6G7', 'Submitted', NULL, 'Zendaya', 'Coleman', 'Inspector', 'zendaya.coleman@example.com', '212-555-1101', 'ENT-4456', 'Tom', 'Holland', 'tom.holland@example.com', '212-555-1102', '2026-03-22 13:00:00', '2026-03-27 11:00:00', '2026-03-27 11:00:00'),
(21, 'TAR-2026-021', 'CONF-H8I9J1', 'Approved', 'Fast-tracked per Commissioner', 'Dak', 'Prescott', 'Battalion Chief', 'dak.prescott@example.com', '212-555-1201', 'NFL-0044', 'Natalie', 'Buffett', 'natalie.buffett@example.com', '212-555-1202', '2026-03-08 09:30:00', '2026-03-14 15:00:00', '2026-03-10 10:00:00'),
(22, 'TAR-2026-022', 'CONF-K2L3M4', 'Submitted', NULL, 'Taylor', 'Swift', 'Chief of Staff', 'taylor.swift@example.com', '212-555-1301', 'MUS-9900', 'Andrea', 'Swift', 'andrea.swift@example.com', '212-555-1302', '2026-03-25 10:00:00', '2026-03-30 14:00:00', '2026-03-30 14:00:00'),
(23, 'TAR-2026-023', 'CONF-N5O6P7', 'Reimbursement', 'Check issued 03/18', 'Denzel', 'Washington', 'Senior Advisor', 'denzel.washington@example.com', '212-555-1401', 'SAG-6677', 'Pauletta', 'Washington', 'pauletta.washington@example.com', '212-555-1402', '2026-01-20 11:00:00', '2026-03-18 09:00:00', '2026-01-25 14:00:00'),
(24, 'TAR-2026-024', 'CONF-Q8R9S1', 'Cancelled', 'Event cancelled by organizer', 'Saquon', 'Barkley', 'Lieutenant', 'saquon.barkley@example.com', '212-555-1501', 'NFL-2626', 'Anna', 'Congdon', 'anna.congdon@example.com', '212-555-1502', '2026-03-12 08:00:00', '2026-03-18 16:00:00', '2026-03-14 09:00:00');

-- ============================================================
-- Event Info
-- ============================================================

INSERT INTO tar_events (request_id, travel_type, event_type, destination, event_date, date_from, date_to, purpose, cost, benefit, car_rental_justification) VALUES
(10, 'OT', 'MD', 'Los Angeles, CA', '2026-04-20', '2026-04-18', '2026-04-22', 'Academy Awards ceremony - representing FDNY at first responder tribute', 3500.00, 'National recognition of FDNY personnel; networking with public safety advocates', NULL),
(11, 'OT', 'MD', 'Las Vegas, NV', '2026-02-09', '2026-02-07', '2026-02-11', 'Super Bowl LX - FDNY honor guard and fire safety demonstration', 4200.00, 'Public safety outreach at major national event; inter-agency coordination', 'Hotel is 15 miles from stadium; taxi costs would exceed rental'),
(12, 'OT', 'MD', 'Cannes, France', '2026-05-15', '2026-05-13', '2026-05-19', 'Cannes Film Festival - international fire safety documentary screening', 6800.00, 'International partnership building; FDNY documentary premiere reaching global audience', NULL),
(13, 'OT', 'SD', 'Miami, FL', '2026-03-15', '2026-03-14', '2026-03-16', 'NFL Combine talent evaluation and youth outreach program', 1800.00, 'Youth mentorship and community engagement at NFL event', NULL),
(14, 'OT', 'MD', 'Nashville, TN', '2026-06-20', '2026-06-18', '2026-06-23', 'BET Awards ceremony and first responder recognition gala', 3200.00, 'Community relations; FDNY diversity recruitment outreach', NULL),
(15, 'OT', 'MD', 'Phoenix, AZ', '2026-03-01', '2026-02-27', '2026-03-03', 'NFL Scouting Combine - fire safety training demonstration', 2800.00, 'Public safety education; partnership with NFL security operations', 'Multiple venue visits across Phoenix metro area'),
(16, 'OT', 'MD', 'Davos, Switzerland', '2026-01-20', '2026-01-18', '2026-01-24', 'World Economic Forum - climate resilience and firefighting panel', 8500.00, 'Global policy influence on fire safety standards; climate adaptation strategies', NULL),
(17, 'DT', NULL, 'Baltimore, MD', NULL, '2026-04-15', '2026-04-15', 'Ravens stadium fire suppression system inspection', 450.00, 'Best practices review for MetLife Stadium upgrades', NULL),
(18, 'OT', 'MD', 'San Francisco, CA', '2026-02-01', '2026-01-30', '2026-02-03', 'SAG Awards and emergency preparedness conference', 3800.00, 'Entertainment industry emergency planning coordination', NULL),
(19, 'OT', 'MD', 'Indianapolis, IN', '2026-02-20', '2026-02-18', '2026-02-22', 'NFL Owners Meeting - stadium safety standards committee', 2400.00, 'Input on national stadium fire safety codes', NULL),
(20, 'OT', 'MD', 'London, UK', '2026-05-01', '2026-04-29', '2026-05-04', 'Met Gala coordination and London Fire Brigade exchange program', 5500.00, 'International fire service knowledge exchange; Met Gala safety operations', NULL),
(21, 'OT', 'SD', 'Dallas, TX', '2026-04-10', '2026-04-09', '2026-04-11', 'Cowboys Stadium emergency response drill and evaluation', 1600.00, 'Large-venue emergency response protocol development', 'Stadium complex requires vehicle for equipment transport'),
(22, 'OT', 'MD', 'Los Angeles, CA', '2026-05-10', '2026-05-08', '2026-05-12', 'Grammy Awards fire safety coordination and VIP protection planning', 4100.00, 'Large-event safety planning; entertainment industry partnerships', NULL),
(23, 'OT', 'MD', 'Washington, DC', '2026-02-10', '2026-02-08', '2026-02-12', 'Kennedy Center Honors - first responder tribute and policy meetings', 2900.00, 'Federal policy engagement; national recognition of fire service', NULL),
(24, 'OT', 'SD', 'Philadelphia, PA', '2026-04-05', '2026-04-04', '2026-04-06', 'Eagles stadium fire safety audit and fan experience review', 1200.00, 'Stadium safety benchmarking for NYC venues', NULL);

-- ============================================================
-- Travel Info
-- ============================================================

INSERT INTO tar_travel_info (request_id, departure_date, departure_time, return_date, return_time, daily_return) VALUES
(10, '2026-04-18', '07:00', '2026-04-22', '18:00', 'N'),
(11, '2026-02-07', '06:30', '2026-02-11', '20:00', 'N'),
(12, '2026-05-13', '18:00', '2026-05-19', '14:00', 'N'),
(13, '2026-03-14', '08:00', '2026-03-16', '17:00', 'N'),
(14, '2026-06-18', '09:00', '2026-06-23', '19:00', 'N'),
(15, '2026-02-27', '06:00', '2026-03-03', '21:00', 'N'),
(16, '2026-01-18', '17:00', '2026-01-24', '12:00', 'N'),
(17, '2026-04-15', '06:00', '2026-04-15', '22:00', 'Y'),
(18, '2026-01-30', '08:00', '2026-02-03', '19:00', 'N'),
(19, '2026-02-18', '07:30', '2026-02-22', '18:30', 'N'),
(20, '2026-04-29', '19:00', '2026-05-04', '15:00', 'N'),
(21, '2026-04-09', '06:00', '2026-04-11', '20:00', 'N'),
(22, '2026-05-08', '07:00', '2026-05-12', '18:00', 'N'),
(23, '2026-02-08', '08:00', '2026-02-12', '17:00', 'N'),
(24, '2026-04-04', '07:00', '2026-04-06', '19:00', 'N');

-- ============================================================
-- Travel Modes
-- ============================================================

INSERT INTO tar_travel_modes (request_id, mode_type, details) VALUES
(10, 'Air', 'JFK to LAX, Delta nonstop'),
(10, 'Taxi', 'Airport to hotel and venue'),
(11, 'Air', 'JFK to LAS, JetBlue'),
(11, 'Car Rental', 'Enterprise mid-size, stadium is 15mi from hotel'),
(12, 'Air', 'JFK to NCE via CDG, Air France'),
(12, 'Train', 'Airport to Cannes via TGV'),
(13, 'Air', 'LGA to MIA, American Airlines'),
(13, 'Taxi', 'Airport to hotel'),
(14, 'Air', 'JFK to BNA, Southwest'),
(14, 'Taxi', 'Airport transfers'),
(15, 'Air', 'JFK to PHX, Delta'),
(15, 'Car Rental', 'Enterprise, multiple venue visits'),
(16, 'Air', 'JFK to ZRH, Swiss Air'),
(16, 'Train', 'Zurich to Davos rail'),
(17, 'Train', 'Penn Station to Baltimore, Amtrak Acela'),
(18, 'Air', 'JFK to SFO, United'),
(18, 'Taxi', 'Airport and local transport'),
(19, 'Air', 'LGA to IND, Delta'),
(19, 'Taxi', 'Airport to hotel and convention center'),
(20, 'Air', 'JFK to LHR, British Airways'),
(20, 'Taxi', 'Heathrow to central London'),
(21, 'Air', 'LGA to DFW, American Airlines'),
(21, 'Car Rental', 'Equipment transport to stadium complex'),
(22, 'Air', 'JFK to LAX, Delta nonstop'),
(22, 'Taxi', 'Airport and venue transfers'),
(23, 'Air', 'LGA to DCA, Delta Shuttle'),
(23, 'Taxi', 'Airport to hotel and Kennedy Center'),
(24, 'Train', 'Penn Station to 30th St Station, Amtrak'),
(24, 'Taxi', 'Station to stadium');

-- ============================================================
-- Lodging
-- ============================================================

INSERT INTO tar_lodging (request_id, hotel_name, hotel_address, hotel_city, hotel_state, hotel_zip, hotel_phone, check_in_date, check_out_date, nightly_rate, num_nights) VALUES
(10, 'The Hollywood Roosevelt', '7000 Hollywood Blvd', 'Los Angeles', 'CA', '90028', '323-856-1970', '2026-04-18', '2026-04-22', 289.00, 4),
(11, 'Allegiant Stadium Hotel', '3950 S Las Vegas Blvd', 'Las Vegas', 'NV', '89119', '702-555-0100', '2026-02-07', '2026-02-11', 349.00, 4),
(12, 'Hotel Barriere Le Majestic', '10 La Croisette', 'Cannes', 'FR', '06400', '+33-4-9238-1234', '2026-05-13', '2026-05-19', 425.00, 6),
(13, 'Miami Beach Resort', '4833 Collins Ave', 'Miami Beach', 'FL', '33140', '305-555-0200', '2026-03-14', '2026-03-16', 229.00, 2),
(14, 'Opryland Resort', '2800 Opryland Dr', 'Nashville', 'TN', '37214', '615-889-1000', '2026-06-18', '2026-06-23', 259.00, 5),
(15, 'Arizona Biltmore', '2400 E Missouri Ave', 'Phoenix', 'AZ', '85016', '602-955-6600', '2026-02-27', '2026-03-03', 275.00, 4),
(16, 'Morosani Schweizerhof', 'Promenade 50', 'Davos', 'CH', '7270', '+41-81-415-5151', '2026-01-18', '2026-01-24', 380.00, 6),
(18, 'Fairmont San Francisco', '950 Mason St', 'San Francisco', 'CA', '94108', '415-772-5000', '2026-01-30', '2026-02-03', 319.00, 4),
(19, 'JW Marriott Indianapolis', '10 S West St', 'Indianapolis', 'IN', '46204', '317-860-5800', '2026-02-18', '2026-02-22', 219.00, 4),
(20, 'The Savoy London', 'Strand', 'London', 'UK', 'WC2R 0EZ', '+44-20-7836-4343', '2026-04-29', '2026-05-04', 395.00, 5),
(21, 'Omni Dallas Hotel', '555 S Lamar St', 'Dallas', 'TX', '75202', '214-744-6664', '2026-04-09', '2026-04-11', 199.00, 2),
(22, 'The Beverly Hilton', '9876 Wilshire Blvd', 'Beverly Hills', 'CA', '90210', '310-274-7777', '2026-05-08', '2026-05-12', 329.00, 4),
(23, 'The Willard InterContinental', '1401 Pennsylvania Ave', 'Washington', 'DC', '20004', '202-628-9100', '2026-02-08', '2026-02-12', 299.00, 4),
(24, 'Philadelphia Marriott', '1201 Market St', 'Philadelphia', 'PA', '19107', '215-625-2900', '2026-04-04', '2026-04-06', 189.00, 2);

-- ============================================================
-- Other Costs
-- ============================================================

INSERT INTO tar_other_costs (request_id, airfare, train, bus, taxi, car_rental, fuel, tolls, parking, lodging_cost, meals, registration, misc, misc_description, total) VALUES
(10, 420.00, 0, 0, 150.00, 0, 0, 0, 0, 1156.00, 320.00, 0, 75.00, 'Event attire dry cleaning', 2121.00),
(11, 380.00, 0, 0, 0, 285.00, 65.00, 0, 0, 1396.00, 400.00, 0, 120.00, 'Parking at stadium', 2646.00),
(12, 1250.00, 45.00, 0, 80.00, 0, 0, 0, 0, 2550.00, 600.00, 350.00, 100.00, 'Screening venue fees', 4975.00),
(13, 290.00, 0, 0, 85.00, 0, 0, 0, 0, 458.00, 180.00, 0, 0, NULL, 1013.00),
(14, 310.00, 0, 0, 120.00, 0, 0, 0, 0, 1295.00, 375.00, 200.00, 50.00, 'Event program materials', 2350.00),
(15, 350.00, 0, 0, 0, 240.00, 55.00, 15.00, 30.00, 1100.00, 300.00, 0, 0, NULL, 2090.00),
(16, 1800.00, 85.00, 0, 60.00, 0, 0, 0, 0, 2280.00, 720.00, 500.00, 150.00, 'Conference materials and translation', 5595.00),
(17, 0, 120.00, 0, 45.00, 0, 0, 0, 0, 0, 60.00, 0, 0, NULL, 225.00),
(18, 390.00, 0, 0, 130.00, 0, 0, 0, 0, 1276.00, 350.00, 150.00, 0, NULL, 2296.00),
(19, 280.00, 0, 0, 95.00, 0, 0, 0, 0, 876.00, 280.00, 0, 75.00, 'Business center printing', 1606.00),
(20, 890.00, 0, 0, 200.00, 0, 0, 0, 0, 1975.00, 500.00, 0, 150.00, 'UK visa processing fee', 3715.00),
(21, 310.00, 0, 0, 0, 195.00, 40.00, 12.00, 25.00, 398.00, 180.00, 0, 0, NULL, 1160.00),
(22, 420.00, 0, 0, 175.00, 0, 0, 0, 0, 1316.00, 360.00, 0, 85.00, 'Security coordination supplies', 2356.00),
(23, 210.00, 0, 0, 110.00, 0, 0, 0, 0, 1196.00, 300.00, 0, 50.00, 'Capitol Hill visitor passes', 1866.00),
(24, 0, 95.00, 0, 60.00, 0, 0, 0, 0, 378.00, 140.00, 0, 0, NULL, 673.00);

-- ============================================================
-- Fiscal Impact
-- ============================================================

INSERT INTO tar_fiscal_impact (request_id, funding_source, budget_code, coib_code, fiscal_year, amount, notes) VALUES
(10, 'FDNY Operating Budget', 'OB-2026-TRV', 'COIB-1001', 'FY2026', 3500.00, NULL),
(11, 'NFL Security Partnership Grant', 'GR-2026-NFL', 'COIB-2002', 'FY2026', 4200.00, 'Co-funded with NFL security office'),
(12, 'International Affairs Division', 'IA-2026-INT', 'COIB-3003', 'FY2026', 6800.00, 'Requires City Hall international travel approval'),
(13, 'FDNY Operating Budget', 'OB-2026-TRV', 'COIB-1001', 'FY2026', 1800.00, NULL),
(14, 'Community Outreach Fund', 'CO-2026-DIV', 'COIB-4004', 'FY2026', 3200.00, 'Diversity recruitment initiative'),
(15, 'FDNY Operating Budget', 'OB-2026-TRV', 'COIB-1001', 'FY2026', 2800.00, NULL),
(16, 'Climate Resilience Grant', 'GR-2026-CLM', 'COIB-5005', 'FY2026', 8500.00, 'Funded by federal climate resilience program'),
(17, 'FDNY Operating Budget', 'OB-2026-TRV', 'COIB-1001', 'FY2026', 450.00, 'Day trip - no lodging'),
(18, 'FDNY Operating Budget', 'OB-2026-TRV', 'COIB-1001', 'FY2026', 3800.00, NULL),
(19, 'NFL Security Partnership Grant', 'GR-2026-NFL', 'COIB-2002', 'FY2026', 2400.00, 'Stadium safety committee participation'),
(20, 'International Affairs Division', 'IA-2026-INT', 'COIB-3003', 'FY2026', 5500.00, 'Fire brigade exchange program'),
(21, 'FDNY Operating Budget', 'OB-2026-TRV', 'COIB-1001', 'FY2026', 1600.00, NULL),
(22, 'FDNY Operating Budget', 'OB-2026-TRV', 'COIB-1001', 'FY2026', 4100.00, 'Large-event safety coordination'),
(23, 'Federal Affairs Office', 'FA-2026-FED', 'COIB-6006', 'FY2026', 2900.00, 'Federal policy engagement travel'),
(24, 'FDNY Operating Budget', 'OB-2026-TRV', 'COIB-1001', 'FY2026', 1200.00, NULL);

-- ============================================================
-- Additional Travelers
-- ============================================================

INSERT INTO tar_additional_travelers (request_id, fname, lname, title, email, phone) VALUES
(10, 'Meryl', 'Streep', 'Deputy Director', 'meryl.streep@example.com', '212-555-0110'),
(10, 'Robert', 'DeNiro', 'Senior Advisor', 'robert.deniro@example.com', '212-555-0111'),
(11, 'Tyreek', 'Hill', 'Lieutenant', 'tyreek.hill@example.com', '212-555-0210'),
(12, 'Ryan', 'Gosling', 'Captain', 'ryan.gosling@example.com', '212-555-0310'),
(14, 'Jay-Z', 'Carter', 'Consultant', 'jayz.carter@example.com', '212-555-0510'),
(14, 'Rihanna', 'Fenty', 'Advisor', 'rihanna.fenty@example.com', '212-555-0511'),
(16, 'Brad', 'Pitt', 'Deputy Commissioner', 'brad.pitt@example.com', '212-555-0710'),
(20, 'Florence', 'Pugh', 'Inspector', 'florence.pugh@example.com', '212-555-1110'),
(22, 'Selena', 'Gomez', 'Coordinator', 'selena.gomez@example.com', '212-555-1310'),
(22, 'Ice', 'Spice', 'Liaison Officer', 'ice.spice@example.com', '212-555-1311');
