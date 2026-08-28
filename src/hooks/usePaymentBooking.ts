import { useMemo, useState } from 'react'
import {
  availablePromoCodes,
  basePricing,
  initialBookedDoctor,
  initialPromo,
  initialSubscriptionPlan,
  subscriptionPlans,
} from '../data/paymentData'
import type {
  CardBrand,
  CardDetails,
  CardValidationErrors,
  ConfirmedAppointment,
  Doctor,
  PaymentMethodId,
  PaymentSummary,
  PaymentSummaryLine,
  PromoCode,
  SubscriptionPlan,
} from '../types/payment'

export function detectCardBrand(number: string): CardBrand {
  const clean = number.replace(/\D/g, '')
  if (/^4/.test(clean)) return 'visa'
  if (/^(5[1-5]|2[2-7])/.test(clean)) return 'mastercard'
  if (/^3[47]/.test(clean)) return 'amex'
  if (/^6(?:011|5)/.test(clean)) return 'discover'
  return 'generic'
}

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  const parts: string[] = []
  for (let i = 0; i < digits.length; i += 4) {
    parts.push(digits.slice(i, i + 4))
  }
  return parts.join(' ')
}

export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}`
  }
  return digits
}

export function formatCvv(value: string): string {
  return value.replace(/\D/g, '').slice(0, 4)
}

export function usePaymentBooking() {
  // Navigation & Menus
  const [activeNav, setActiveNav] = useState('dashboard')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Doctor & Booking
  const [doctor, setDoctor] = useState<Doctor>(initialBookedDoctor)
  const [isEditBookingOpen, setIsEditBookingOpen] = useState(false)

  // Subscription Plan
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>(initialSubscriptionPlan)
  const [isChangePlanOpen, setIsChangePlanOpen] = useState(false)

  // Promo Code
  const [promo, setPromo] = useState<PromoCode>(initialPromo)
  const [promoInput, setPromoInput] = useState('')
  const [promoError, setPromoError] = useState<string | null>(null)
  const [isApplyingPromo, setIsApplyingPromo] = useState(false)

  // Payment Method Selection
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodId>('card')

  // Card details
  const [card, setCard] = useState<CardDetails>({
    number: '4242 4242 4242 4242',
    expiry: '12/28',
    cvv: '***',
    holder: 'Alex Johnson',
  })
  const [cardErrors, setCardErrors] = useState<CardValidationErrors>({})
  const [showCvv, setShowCvv] = useState(false)

  // UPI details
  const [selectedUpiProvider, setSelectedUpiProvider] = useState<string>('gpay')
  const [upiId, setUpiId] = useState<string>('alex.johnson@oksbi')
  const [upiError, setUpiError] = useState<string | null>(null)

  // Bank & Wallet
  const [selectedBank, setSelectedBank] = useState<string>('hdfc')
  const [selectedWallet, setSelectedWallet] = useState<string>('apple-pay')

  // Confirmation Flow
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [confirmedAppointment, setConfirmedAppointment] = useState<ConfirmedAppointment | null>(null)
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  // Card Brand Detection
  const cardBrand = useMemo(() => detectCardBrand(card.number), [card.number])

  // Single Source of Truth for Calculations
  const paymentSummary: PaymentSummary = useMemo(() => {
    const subtotalBeforeDiscount =
      basePricing.consultationFee + basePricing.diagnosticLabCredits + basePricing.serviceTaxes

    const promoDiscountAmount = promo.applied ? promo.discount : 0
    const planDiscountAmount = selectedPlan.discount
    const totalDiscountAmount = promoDiscountAmount + planDiscountAmount

    const totalToPay = Math.max(0, subtotalBeforeDiscount - totalDiscountAmount)
    const savedAmount = totalDiscountAmount

    const lines: PaymentSummaryLine[] = [
      {
        id: 'consultation',
        label: 'Consultation Fee',
        amount: basePricing.consultationFee,
      },
      {
        id: 'lab',
        label: 'Diagnostic Lab Credits',
        amount: basePricing.diagnosticLabCredits,
      },
      {
        id: 'gst',
        label: 'Service Taxes (GST)',
        amount: basePricing.serviceTaxes,
      },
    ]

    if (totalDiscountAmount > 0) {
      lines.push({
        id: 'discount',
        label: 'Pro Health+ Discount',
        amount: totalDiscountAmount,
        isDiscount: true,
      })
    }

    return {
      lines,
      subtotal: subtotalBeforeDiscount,
      serviceTaxes: basePricing.serviceTaxes,
      promoDiscount: promoDiscountAmount,
      planDiscount: planDiscountAmount,
      totalDiscount: totalDiscountAmount,
      total: totalToPay,
      saved: savedAmount,
    }
  }, [promo, selectedPlan])

  // Promo Code Handlers
  function handleApplyPromo() {
    const raw = promoInput.trim()
    if (!raw) {
      setPromoError('Please enter a promo code')
      return
    }

    const code = raw.toUpperCase()
    if (promo.applied && promo.code.toUpperCase() === code) {
      setPromoError(`Code ${code} is already applied`)
      return
    }

    setIsApplyingPromo(true)
    setPromoError(null)

    setTimeout(() => {
      setIsApplyingPromo(false)
      const discount = availablePromoCodes[code]
      if (discount !== undefined) {
        setPromo({
          code,
          discount,
          applied: true,
        })
        setPromoInput('')
        setPromoError(null)
        setStatusMessage(`Promo code ${code} applied successfully! Saved $${discount.toFixed(2)}`)
      } else {
        setPromoError(`"${raw}" is not a valid promo code. Try HEALTH20, WELCOME10, or SUPER50.`)
      }
    }, 400)
  }

  function handleRemovePromo() {
    setPromo({
      code: '',
      discount: 0,
      applied: false,
    })
    setPromoInput('')
    setPromoError(null)
    setStatusMessage('Promo code removed')
  }

  // Card Change Handlers
  function handleCardChange(patch: Partial<CardDetails>) {
    const updated = { ...card, ...patch }

    if (patch.number !== undefined) {
      updated.number = formatCardNumber(patch.number)
    }
    if (patch.expiry !== undefined) {
      updated.expiry = formatExpiry(patch.expiry)
    }
    if (patch.cvv !== undefined) {
      updated.cvv = formatCvv(patch.cvv)
    }

    setCard(updated)

    // Clear individual errors on change
    if (patch.number && cardErrors.number) setCardErrors((prev) => ({ ...prev, number: undefined }))
    if (patch.expiry && cardErrors.expiry) setCardErrors((prev) => ({ ...prev, expiry: undefined }))
    if (patch.cvv && cardErrors.cvv) setCardErrors((prev) => ({ ...prev, cvv: undefined }))
    if (patch.holder && cardErrors.holder) setCardErrors((prev) => ({ ...prev, holder: undefined }))
  }

  // Plan Selection Handler
  function handleSelectPlan(planId: string) {
    const found = subscriptionPlans.find((p) => p.id === planId)
    if (found) {
      setSelectedPlan(found)
      setIsChangePlanOpen(false)
      setStatusMessage(`Subscription plan updated to ${found.name}`)
    }
  }

  // Doctor Booking Edit Handler
  function handleUpdateDoctorBooking(updates: Partial<Doctor>) {
    setDoctor((prev) => ({ ...prev, ...updates }))
    setIsEditBookingOpen(false)
    setStatusMessage('Booking details updated successfully')
  }

  // Confirmation Flow Validation & Submission
  function handleConfirmAppointment() {
    if (isSubmitting) return

    // Validation based on selected payment method
    if (selectedMethod === 'card') {
      const errors: CardValidationErrors = {}
      const cleanNum = card.number.replace(/\D/g, '')
      if (cleanNum.length < 15) {
        errors.number = 'Please enter a valid 16-digit card number'
      }
      if (!/^\d{2}\/\d{2}$/.test(card.expiry)) {
        errors.expiry = 'Valid MM/YY required'
      }
      const cleanCvv = card.cvv.replace(/\D/g, '')
      if (cleanCvv.length < 3 && card.cvv !== '***') {
        errors.cvv = '3 or 4 digits'
      }
      if (!card.holder.trim()) {
        errors.holder = 'Cardholder name is required'
      }

      if (Object.keys(errors).length > 0) {
        setCardErrors(errors)
        setStatusMessage('Please fix the errors in your card details.')
        return
      }
    }

    if (selectedMethod === 'upi') {
      if (!upiId.trim() || !upiId.includes('@')) {
        setUpiError('Please enter a valid UPI ID (e.g. name@upi)')
        setStatusMessage('Please enter a valid UPI ID.')
        return
      }
      setUpiError(null)
    }

    setIsSubmitting(true)
    setStatusMessage('Processing appointment and payment...')

    setTimeout(() => {
      setIsSubmitting(false)
      const refId = `MED-${Math.floor(100000 + Math.random() * 900000)}`
      const confirmed: ConfirmedAppointment = {
        referenceId: refId,
        doctor,
        date: doctor.appointmentDate ?? 'Today, Oct 24',
        time: doctor.appointmentTime ?? '10:30 AM - 11:00 AM',
        consultationType: doctor.consultationType,
        paymentMethod: selectedMethod,
        totalPaid: paymentSummary.total,
        totalSaved: paymentSummary.saved,
        confirmedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }

      setConfirmedAppointment(confirmed)
      setIsSuccessModalOpen(true)
      setStatusMessage(`Appointment confirmed! Booking Reference: ${refId}`)
    }, 1100)
  }

  return {
    // Navigation
    activeNav,
    setActiveNav,
    mobileMenuOpen,
    setMobileMenuOpen,

    // Doctor Booking
    doctor,
    isEditBookingOpen,
    setIsEditBookingOpen,
    handleUpdateDoctorBooking,

    // Plan
    selectedPlan,
    isChangePlanOpen,
    setIsChangePlanOpen,
    handleSelectPlan,

    // Promo
    promo,
    promoInput,
    setPromoInput,
    promoError,
    isApplyingPromo,
    handleApplyPromo,
    handleRemovePromo,

    // Payment Methods
    selectedMethod,
    setSelectedMethod,

    // Card Details
    card,
    cardErrors,
    cardBrand,
    showCvv,
    setShowCvv,
    handleCardChange,

    // UPI
    selectedUpiProvider,
    setSelectedUpiProvider,
    upiId,
    setUpiId,
    upiError,

    // Net Banking & Wallet
    selectedBank,
    setSelectedBank,
    selectedWallet,
    setSelectedWallet,

    // Calculations
    paymentSummary,

    // Confirmation
    isSubmitting,
    confirmedAppointment,
    isSuccessModalOpen,
    setIsSuccessModalOpen,
    handleConfirmAppointment,
    statusMessage,
  }
}
