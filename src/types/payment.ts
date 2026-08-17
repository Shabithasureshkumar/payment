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
  consultationType: string
  avatarUrl: string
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

export interface PaymentMethod {
  id: PaymentMethodId
  label: string
  /** Whether the option renders an expanded body when selected. */
  expandable: boolean
}

export interface CardDetails {
  number: string
  expiry: string
  cvv: string
  holder: string
}

export interface PromoCode {
  code: string
  /** Discount in the summary currency, already applied when > 0. */
  discount: number
  applied: boolean
}

export interface SubscriptionPlan {
  name: string
  status: string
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
  total: number
  saved: number
}

export interface NavItem {
  id: string
  label: string
}
