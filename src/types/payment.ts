/** Domain types for the booking-confirmation / payment screen. */

export interface Doctor {
  id: string
  name: string
  /** Short specialisation badge, e.g. "Senior Neurologist". */
  specialityBadge: string
  department: string
  experience: string
  rating: number
  reviewCount: number
  /** Small pill badges rendered under the doctor meta row. */
  tags: DoctorTag[]
  consultationType: 'Video Consultation' | 'In-Person Consultation' | string
  avatarUrl: string
  appointmentDate?: string
  appointmentTime?: string
}

export interface DoctorTag {
  label: string
  tone: 'success' | 'info'
}

export interface StaffMember {
  name: string
  role: string
  avatarUrl: string
}

export type PaymentMethodId = 'upi' | 'card' | 'netbanking' | 'wallet'

export type CardBrand = 'visa' | 'mastercard' | 'amex' | 'discover' | 'paypal' | 'generic'

export interface CardDetails {
  number: string
  expiry: string
  cvv: string
  holder: string
}

export interface CardValidationErrors {
  number?: string
  expiry?: string
  cvv?: string
  holder?: string
}

export interface UPIProvider {
  id: string
  name: string
}

export interface BankOption {
  id: string
  name: string
  code: string
}

export interface WalletOption {
  id: string
  name: string
}

export interface PromoCode {
  code: string
  /** Discount in the summary currency, already applied when > 0. */
  discount: number
  applied: boolean
  description?: string
}

export interface SubscriptionPlan {
  id: string
  name: string
  status: string
  discount: number
  priceMonthly: number
  features: string[]
}

export interface PaymentSummaryLine {
  id: string
  label: string
  amount: number
  /** Discounts are rendered in the brand purple with a leading minus. */
  isDiscount?: boolean
}

export interface PaymentSummary {
  lines: PaymentSummaryLine[]
  subtotal: number
  serviceTaxes: number
  promoDiscount: number
  planDiscount: number
  totalDiscount: number
  total: number
  saved: number
}

export interface NavItem {
  id: string
  label: string
}

export interface ConfirmedAppointment {
  referenceId: string
  doctor: Doctor
  date: string
  time: string
  consultationType: string
  paymentMethod: PaymentMethodId
  totalPaid: number
  totalSaved: number
  confirmedAt: string
}
