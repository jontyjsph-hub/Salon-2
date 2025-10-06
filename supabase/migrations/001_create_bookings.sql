/*
  # Create Bookings Table for Salon Appointments

  ## Overview
  This migration creates a comprehensive bookings system for the Luxe Salon website.
  It allows clients to book appointments and stores all booking details securely.

  ## New Tables

  ### `bookings`
  - `id` (uuid, primary key) - Unique identifier for each booking
  - `name` (text) - Client's full name
  - `phone` (text) - Client's contact phone number
  - `email` (text) - Client's email address
  - `date` (date) - Preferred appointment date
  - `time` (text) - Preferred appointment time
  - `service` (text) - Selected service type
  - `status` (text) - Booking status (pending, confirmed, completed, cancelled)
  - `created_at` (timestamptz) - Timestamp when booking was created
  - `updated_at` (timestamptz) - Timestamp when booking was last updated

  ## Security

  - Enable RLS on bookings table for data protection
  - Add policy allowing anonymous users to insert bookings (public booking form)
  - Add policy allowing authenticated staff to view all bookings
  - Add policy allowing authenticated staff to update booking status

  ## Indexes

  - Index on email for quick client lookup
  - Index on date for appointment scheduling
  - Index on status for filtering bookings
*/

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  date date NOT NULL,
  time text NOT NULL,
  service text NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone to create bookings (public booking form)
CREATE POLICY "Anyone can create bookings"
  ON bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Policy: Allow authenticated users to view all bookings (for staff dashboard)
CREATE POLICY "Authenticated users can view all bookings"
  ON bookings
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Allow authenticated users to update booking status
CREATE POLICY "Authenticated users can update bookings"
  ON bookings
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_bookings_email ON bookings(email);
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings(date);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at DESC);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
DROP TRIGGER IF EXISTS update_bookings_updated_at ON bookings;
CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
