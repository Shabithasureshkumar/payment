import avatarDavidBrock from '../assets/image.jpg'
import doctorSarahJenkins from '../assets/Sarah Jenkins.jpg'
import type {
  Doctor,
  NavItem,
  PaymentSummary,
  StaffMember,
  SubscriptionPlan,
} from '../types/payment'

export const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'appointment', label: 'Appointment' },
  { id: 'patient', label: 'Patient' },
  { id: 'reports', label: 'Reports' },
  { id: 'chats', label: 'Chats' },
  { id: 'billing', label: 'Billing' },
]

export const currentUser: StaffMember = {
  name: 'David Brock',
  role: 'General Physician',
  avatarUrl: avatarDavidBrock,
}

export const bookedDoctor: Doctor = {
  id: 'dr-sarah-jenkins',
  name: 'Dr. Sarah Jenkins',
  specialityBadge: 'Senior Neurologist',
  department: 'Family Medicine',
  experience: '12+ Years Exp.',
  rating: 4.8,
  reviewCount: 1299,
  consultationType: 'Video Consultation',
  avatarUrl: doctorSarahJenkins,
  tags: [
    {
      label: 'Available today',
      tone: 'success',
    },
    {
      label: 'Highly rated',
      tone: 'info',
    },
  ],
}

export const subscriptionPlan: SubscriptionPlan = {
  name: 'Mednevo Plus',
  status: 'Your active plan',
}

export const paymentSummary: PaymentSummary = {
  lines: [
    {
      id: 'consultation',
      label: 'Consultation Fee',
      amount: 180,
    },
    {
      id: 'lab',
      label: 'Diagnostic Lab Credits',
      amount: 45,
    },
    {
      id: 'gst',
      label: 'Service Taxes (GST)',
      amount: 12.5,
    },
    {
      id: 'discount',
      label: 'Pro Health+ Discount',
      amount: 35,
      isDiscount: true,
    },
  ],
  total: 202.5,
  saved: 35,
}

/** Fixed-locale currency formatting so the rendered totals match the design. */
export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`
}