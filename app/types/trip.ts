export interface City {
  city: string;
  airport: string;
  coordinates: [number, number];
}

export interface Flight {
  flight_id: string;
  airline: string;
  origin: string;
  destination: string;
  origin_city: string;
  destination_city: string;
  departure_time: string;
  price: number;
}

export interface Hotel {
  hotel_id: string;
  name: string;
  location: string;
  rating: number;
  price_per_night: number;
  amenities: string[];
  city: string;
  coordinates: [number, number];
}

export interface EventItem {
  event_id: string;
  title: string;
  date: string;
  location: string;
  city: string;
  ticket_price: number;
  coordinates: [number, number];
}

export interface Review {
  review_id: string;
  user_id: string;
  target_id: string;
  target_type: 'HOTEL' | 'FLIGHT' | 'EVENT';
  rating: number;
  comment: string;
  timestamp: string;
  images: string[];
}
