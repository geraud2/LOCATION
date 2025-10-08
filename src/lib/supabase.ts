import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  is_owner: boolean;
  avatar_url: string;
  created_at: string;
};

export type Neighborhood = {
  id: string;
  name: string;
  city: string;
  description: string;
  image_url: string;
  lat: number;
  lng: number;
  created_at: string;
};

export type Room = {
  id: string;
  owner_id: string;
  neighborhood_id: string;
  title: string;
  description: string;
  price: number;
  surface_area: number;
  address: string;
  lat: number;
  lng: number;
  has_wifi: boolean;
  has_tv: boolean;
  has_parking: boolean;
  has_kitchen: boolean;
  has_bathroom: boolean;
  near_transport: boolean;
  images: string[];
  available: boolean;
  created_at: string;
};

export type Review = {
  id: string;
  room_id: string;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
};

export type Booking = {
  id: string;
  room_id: string;
  user_id: string;
  start_date: string;
  end_date: string;
  status: string;
  message: string;
  created_at: string;
};
