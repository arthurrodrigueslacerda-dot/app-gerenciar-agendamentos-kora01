export type UserRole = 'super_admin' | 'company_admin' | 'staff' | 'client';

export type SubscriptionStatus = 'active' | 'cancelled' | 'past_due' | 'trialing' | 'paused';

export type PlanType = 'free' | 'pro';

export type AppointmentStatus = 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';

export type RecurrenceType = 'daily' | 'weekly' | 'monthly' | 'custom';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface User {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  avatar_url?: string;
  role: UserRole;
  language: string;
  timezone: string;
  created_at: string;
  updated_at: string;
}

export interface Company {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  business_type: string;
  description?: string;
  logo_url?: string;
  cover_url?: string;
  
  // Regional settings
  country: string;
  currency: string;
  timezone: string;
  language: string;
  
  // Address
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  
  // Contact
  phone?: string;
  email?: string;
  website?: string;
  
  // Booking settings
  booking_enabled: boolean;
  online_booking_enabled: boolean;
  require_confirmation: boolean;
  min_booking_notice: number;
  max_booking_advance: number;
  
  // Customization
  primary_color: string;
  secondary_color: string;
  
  // Plan and subscription
  plan: PlanType;
  subscription_status: SubscriptionStatus;
  subscription_started_at?: string;
  subscription_ends_at?: string;
  trial_ends_at?: string;
  
  // Limits
  staff_limit: number;
  current_staff_count: number;
  
  // Status
  is_active: boolean;
  is_suspended: boolean;
  suspended_reason?: string;
  
  created_at: string;
  updated_at: string;
}

export interface CompanyMember {
  id: string;
  company_id: string;
  user_id: string;
  role: UserRole;
  
  is_active: boolean;
  can_manage_appointments: boolean;
  can_manage_clients: boolean;
  can_manage_services: boolean;
  can_view_reports: boolean;
  
  working_hours?: Record<string, Array<{ start: string; end: string }>>;
  
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  company_id: string;
  name: string;
  description?: string;
  duration: number;
  price: number;
  currency: string;
  
  is_active: boolean;
  requires_deposit: boolean;
  deposit_amount?: number;
  max_advance_booking?: number;
  buffer_time: number;
  
  points_awarded: number;
  
  category?: string;
  color?: string;
  display_order: number;
  
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  company_id: string;
  user_id?: string;
  
  full_name: string;
  email?: string;
  phone?: string;
  
  birth_date?: string;
  gender?: string;
  notes?: string;
  
  points: number;
  total_appointments: number;
  total_spent: number;
  
  preferred_staff_id?: string;
  language: string;
  
  email_notifications: boolean;
  sms_notifications: boolean;
  
  is_blocked: boolean;
  is_vip: boolean;
  
  custom_fields?: Record<string, any>;
  
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id: string;
  company_id: string;
  client_id: string;
  service_id: string;
  staff_id: string;
  
  start_time: string;
  end_time: string;
  timezone: string;
  
  status: AppointmentStatus;
  
  notes?: string;
  internal_notes?: string;
  
  is_recurring: boolean;
  recurrence_rule?: {
    type: RecurrenceType;
    interval: number;
    until?: string;
  };
  parent_appointment_id?: string;
  
  price: number;
  paid: boolean;
  payment_method?: string;
  
  confirmed_at?: string;
  reminder_sent_at?: string;
  sms_reminder_sent: boolean;
  
  points_awarded: number;
  points_redeemed: number;
  
  created_at: string;
  updated_at: string;
  created_by?: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  link?: string;
  is_read: boolean;
  read_at?: string;
  created_at: string;
}

export interface BusinessHours {
  id: string;
  company_id: string;
  day_of_week: number;
  is_open: boolean;
  open_time?: string;
  close_time?: string;
  breaks?: Array<{ start: string; end: string }>;
  created_at: string;
  updated_at: string;
}

export interface PointsTransaction {
  id: string;
  company_id: string;
  client_id: string;
  points: number;
  reason: string;
  appointment_id?: string;
  created_at: string;
}

export interface Campaign {
  id: string;
  company_id: string;
  created_by?: string;
  name: string;
  message: string;
  target_segment?: Record<string, any>;
  scheduled_for?: string;
  sent_at?: string;
  total_recipients: number;
  total_sent: number;
  total_failed: number;
  total_cost: number;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed';
  created_at: string;
}

export interface Resource {
  id: string;
  company_id: string;
  name: string;
  description?: string;
  resource_type: 'room' | 'equipment' | 'vehicle';
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Waitlist {
  id: string;
  company_id: string;
  client_id: string;
  service_id: string;
  staff_id?: string;
  preferred_date?: string;
  preferred_time_start?: string;
  preferred_time_end?: string;
  notes?: string;
  is_active: boolean;
  notified_at?: string;
  created_at: string;
}

// Plan features
export interface PlanFeatures {
  unlimited_bookings: boolean;
  online_booking: boolean;
  public_profile: boolean;
  basic_clients: boolean;
  email_confirmation: boolean;
  app_reminders: boolean;
  appointment_gaps: boolean;
  unlimited_history: boolean;
  sms_reminders: boolean;
  waitlist: boolean;
  booking_widget: boolean;
  sms_campaigns: boolean;
  advanced_filters: boolean;
  recurring_appointments: boolean;
  resource_management: boolean;
  unlimited_staff: boolean;
  change_history: boolean;
  custom_fields: boolean;
  analytics: boolean;
}

export const FREE_PLAN_FEATURES: PlanFeatures = {
  unlimited_bookings: true,
  online_booking: true,
  public_profile: true,
  basic_clients: true,
  email_confirmation: true,
  app_reminders: true,
  appointment_gaps: true,
  unlimited_history: false,
  sms_reminders: false,
  waitlist: false,
  booking_widget: false,
  sms_campaigns: false,
  advanced_filters: false,
  recurring_appointments: false,
  resource_management: false,
  unlimited_staff: false,
  change_history: false,
  custom_fields: false,
  analytics: false,
};

export const PRO_PLAN_FEATURES: PlanFeatures = {
  unlimited_bookings: true,
  online_booking: true,
  public_profile: true,
  basic_clients: true,
  email_confirmation: true,
  app_reminders: true,
  appointment_gaps: true,
  unlimited_history: true,
  sms_reminders: true,
  waitlist: true,
  booking_widget: true,
  sms_campaigns: true,
  advanced_filters: true,
  recurring_appointments: true,
  resource_management: true,
  unlimited_staff: true,
  change_history: true,
  custom_fields: true,
  analytics: true,
};

// Business types
export const BUSINESS_TYPES = [
  'hair_salon',
  'barber',
  'beauty',
  'nails',
  'tattoo',
  'tanning',
  'massage',
  'medical',
  'osteopathy',
  'physiotherapy',
  'podiatry',
  'dental',
  'psychology',
  'training',
  'consulting',
  'photography',
  'legal',
  'government',
  'automotive',
  'cycling',
  'repair',
  'cleaning',
  'pets',
  'golf',
  'fitness',
  'entertainment',
  'venues',
  'other',
] as const;

export type BusinessType = typeof BUSINESS_TYPES[number];
