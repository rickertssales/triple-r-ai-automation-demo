/*
  # Create bookings table for contact form submissions

  1. New Tables
    - `bookings`
      - `id` (uuid, primary key) - Unique identifier for each booking
      - `name` (text) - Customer's full name
      - `email` (text) - Customer's email address
      - `company` (text) - Customer's company name (optional)
      - `phone` (text) - Customer's phone number (optional)
      - `message` (text) - Customer's message/requirements (optional)
      - `created_at` (timestamptz) - Timestamp when booking was created
      
  2. Security
    - Enable RLS on `bookings` table
    - Add policy for anyone to insert bookings (public form submission)
    - No read policies needed as this is a one-way contact form
    
  3. Notes
    - The table stores contact form submissions for the Triple R Automation landing page
    - Public insert access allows form submissions without authentication
    - Admin access to view bookings should be handled separately via service role
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text DEFAULT '',
  phone text DEFAULT '',
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit bookings"
  ON bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);