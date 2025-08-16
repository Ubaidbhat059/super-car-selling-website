export interface Car {
  id: number;
  brand: string;
  model: string;
  price: number;
  image: string;
  description: string;
  year: number;
  fuelType: string;
  mileage: number;
  horsepower: number;
  topSpeed: number;
  acceleration: string;
  gallery: string[];
}

export interface TestDriveRequest {
  id: number;
  name: string;
  email: string;
  phone: string;
  carId: number;
  preferredDate: string;
  message: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}