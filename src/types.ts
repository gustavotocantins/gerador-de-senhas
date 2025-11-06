export type BarberAvailabilityView = 'daily' | 'weekly' | 'monthly';

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  photoUrl?: string;
  notes?: string;
  visitHistory: VisitRecord[];
  loyaltyPoints: number;
  subscription?: Subscription;
}

export interface VisitRecord {
  id: string;
  date: string;
  serviceId: string;
  professionalId: string;
  notes?: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  duration: number;
  price: number;
  description?: string;
}

export interface Professional {
  id: string;
  name: string;
  specialties: string[];
  availability: BarberAvailability;
}

export interface BarberAvailability {
  workingDays: string[];
  startTime: string;
  endTime: string;
  blockedSlots: string[];
}

export interface Appointment {
  id: string;
  clientId: string;
  professionalId: string;
  serviceId: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  confirmationChannel: 'notification' | 'sms' | 'whatsapp';
}

export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  description?: string;
  tags?: string[];
}

export interface FinancialRecord {
  id: string;
  appointmentId?: string;
  type: 'sale' | 'expense' | 'commission';
  amount: number;
  date: string;
  description: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  minimum: number;
  unit: string;
  lastUpdated: string;
}

export interface LoyaltyReward {
  id: string;
  clientId: string;
  pointsEarned: number;
  date: string;
  note?: string;
}

export interface Subscription {
  id: string;
  clientId: string;
  planName: string;
  monthlyPrice: number;
  benefits: string[];
  status: 'active' | 'paused' | 'cancelled';
  renewalDate: string;
}

export interface PaymentRecord {
  id: string;
  clientId: string;
  appointmentId?: string;
  method: 'pix' | 'credit' | 'debit';
  amount: number;
  status: 'paid' | 'pending';
  date: string;
  notes?: string;
}

export interface DashboardMetrics {
  totalClients: number;
  todayAppointments: number;
  monthlyRevenue: number;
  loyaltyMembers: number;
}
