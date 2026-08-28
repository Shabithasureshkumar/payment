import avatarDavidBrock from '../assets/image.jpg'
import doctorSarahJenkins from '../assets/Sarah Jenkins.jpg'
import type {
  BankOption,
  Doctor,
  NavItem,
  PromoCode,
  StaffMember,
  SubscriptionPlan,
  WalletOption,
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

export const initialBookedDoctor: Doctor = {
  id: 'dr-sarah-jenkins',
  name: 'Dr. Sarah Jenkins',
  specialityBadge: 'SENIOR NEUROLOGIST',
  department: 'Family Medicine',
  experience: '12+ Years Exp.',
  rating: 4.8,
  reviewCount: 1299,
  consultationType: 'Video Consultation',
  avatarUrl: doctorSarahJenkins,
  appointmentDate: 'Today, Oct 24',
  appointmentTime: '10:30 AM - 11:00 AM',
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

export const basePricing = {
  consultationFee: 180.0,
  diagnosticLabCredits: 45.0,
  serviceTaxes: 12.5,
}

export const availablePromoCodes: Record<string, number> = {
  HEALTH20: 20.0,
  WELCOME10: 10.0,
  SUPER50: 50.0,
  MEDNEVO15: 15.0,
  DOC25: 25.0,
  PROHEALTH: 35.0,
}

export const initialPromo: PromoCode = {
  code: 'HEALTH20',
  discount: 20.0,
  applied: true,
  description: 'Special Health Checkup discount',
}

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: 'Basic Plan',
    status: 'Standard membership',
    discount: 0,
    priceMonthly: 0,
    features: ['Pay per visit', 'Standard support', 'Standard wait times'],
  },
  {
    id: 'mednevo-plus',
    name: 'Mednevo Plus',
    status: 'Your active plan',
    discount: 15.0,
    priceMonthly: 19.99,
    features: ['$15 off every consultation', 'Priority AI health assistant', 'Free prescription renewals', '24/7 care team access'],
  },
  {
    id: 'mednevo-platinum',
    name: 'Mednevo Platinum',
    status: 'VIP membership',
    discount: 30.0,
    priceMonthly: 39.99,
    features: ['$30 off every consultation', 'Unlimited AI diagnostics', 'Zero wait time priority', 'Free lab pickup credits'],
  },
]

export const initialSubscriptionPlan: SubscriptionPlan = subscriptionPlans[1] // Mednevo Plus ($15 discount)

export const popularBanks: BankOption[] = [
  { id: 'hdfc', name: 'HDFC Bank', code: 'HDFC' },
  { id: 'icici', name: 'ICICI Bank', code: 'ICIC' },
  { id: 'sbi', name: 'State Bank of India', code: 'SBIN' },
  { id: 'axis', name: 'Axis Bank', code: 'UTIB' },
  { id: 'kotak', name: 'Kotak Mahindra', code: 'KKBK' },
  { id: 'chase', name: 'Chase Bank', code: 'CHAS' },
]

export const availableWallets: WalletOption[] = [
  { id: 'apple-pay', name: 'Apple Pay' },
  { id: 'google-wallet', name: 'Google Wallet' },
  { id: 'paypal', name: 'PayPal Balance' },
  { id: 'amazon-pay', name: 'Amazon Pay' },
]

/** Fixed-locale currency formatting so the rendered totals match the design. */
export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`
}