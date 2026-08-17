import { useState } from 'react'
import { BookingDetailsCard } from '../components/BookingDetailsCard'
import {
  DashboardNavigation,
  MobileNavigationPanel,
} from '../components/DashboardNavigation'
import { DoctorHeader } from '../components/DoctorHeader'
import { HeroBanner } from '../components/HeroBanner'
import { PaymentMethodCard } from '../components/PaymentMethodCard'
import { PaymentSummaryCard } from '../components/PaymentSummaryCard'
import { PromoCodeCard } from '../components/PromoCodeCard'
import { SubscriptionPlanCard } from '../components/SubscriptionPlanCard'
import {
  bookedDoctor,
  currentUser,
  navItems,
  paymentSummary,
  subscriptionPlan,
} from '../data/paymentData'
import type {
  CardDetails,
  PaymentMethodId,
  PromoCode,
} from '../types/payment'

const initialCard: CardDetails = {
  number: '4242 4242 4242 4242',
  expiry: '12/28',
  cvv: '123',
  holder: 'Alex Johnson',
}

const initialPromo: PromoCode = {
  code: 'HEALTH20',
  discount: 20,
  applied: true,
}

export function PaymentPage() {
  const [activeNav, setActiveNav] = useState('dashboard')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [selectedMethod, setSelectedMethod] =
    useState<PaymentMethodId>('card')

  const [card, setCard] =
    useState<CardDetails>(initialCard)

  const [promo, setPromo] =
    useState<PromoCode>(initialPromo)

  const [promoInput, setPromoInput] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  function handleNavSelect(id: string) {
    setActiveNav(id)
    setMobileMenuOpen(false)
  }

  function handleApplyPromo() {
    const code = promoInput.trim()

    if (!code) return

    setPromo({
      code,
      discount: initialPromo.discount,
      applied: true,
    })

    setStatusMessage(`Promo code ${code} applied.`)
  }

  return (
    <div className="min-h-screen bg-canvas">
      {/* =====================================================
          PAGE CONTAINER
         ===================================================== */}
      <div
        className="
          mx-auto
          w-full
          max-w-[1440px]
          px-4
          py-4
          sm:px-6
          lg:px-6
          lg:py-5
        "
      >
        {/* ===================================================
            HEADER
           =================================================== */}
        <header>
          <div className="flex items-center justify-between gap-4 lg:gap-[30px]">
            {/* Navigation position adjustment */}
            <div className="lg:-ml-[15px]">
              <DashboardNavigation
                items={navItems}
                activeId={activeNav}
                onSelect={handleNavSelect}
                mobileMenuOpen={mobileMenuOpen}
                onToggleMobileMenu={() =>
                  setMobileMenuOpen((open) => !open)
                }
              />
            </div>

            <DoctorHeader user={currentUser} />
          </div>

          <MobileNavigationPanel
            items={navItems}
            activeId={activeNav}
            onSelect={handleNavSelect}
            open={mobileMenuOpen}
          />
        </header>

        {/* ===================================================
            MAIN CONTENT
           =================================================== */}
        <main className="mt-5 lg:mt-6">
          {/* Hero */}
          <HeroBanner
            title="Booking confirmation"
            subtitle="Consult and get better with top specialists powered by AI"
          />

          {/* =================================================
              MAIN TWO COLUMN LAYOUT
             ================================================= */}
          <div
            className="
              mt-4
              flex
              flex-col
              gap-3

              lg:flex-row
              lg:items-start
              lg:gap-[11px]
            "
          >
            {/* =================================================
                LEFT COLUMN
               ================================================= */}
            <div
              className="
                contents

                lg:flex
                lg:w-[40.6%]
                lg:min-w-0
                lg:flex-col
                lg:gap-[20px]
              "
            >
              {/* Booking Details */}
              <div className="order-1 min-w-0 lg:order-none">
                <BookingDetailsCard
                  doctor={bookedDoctor}
                  onEditBooking={() =>
                    setStatusMessage(
                      'Booking status is now editable.',
                    )
                  }
                />
              </div>

              {/* Payment Method */}
              <div className="order-3 min-w-0 lg:order-none">
                <PaymentMethodCard
                  selectedMethod={selectedMethod}
                  onSelectMethod={setSelectedMethod}
                  card={card}
                  onCardChange={(patch) =>
                    setCard((current) => ({
                      ...current,
                      ...patch,
                    }))
                  }
                />
              </div>
            </div>

            {/* =================================================
                RIGHT COLUMN
               ================================================= */}
            <div
              className="
                contents

                lg:flex
                lg:w-[58.6%]
                lg:min-w-0
                lg:flex-col
                lg:gap-[23px]
              "
            >
              {/* Promo + Subscription */}
              <div
                className="
                  order-2
                  flex
                  min-w-0
                  flex-col
                  gap-3

                  lg:order-none
                  lg:flex-row
                  lg:gap-[19px]
                "
              >
                {/* Promo */}
                <div className="min-w-0 lg:w-[48.5%]">
                  <PromoCodeCard
                    promo={promo}
                    value={promoInput}
                    onValueChange={setPromoInput}
                    onApply={handleApplyPromo}
                  />
                </div>

                {/* Subscription */}
                <div className="min-w-0 lg:flex-1">
                  <SubscriptionPlanCard
                    plan={subscriptionPlan}
                    onChangePlan={() =>
                      setStatusMessage(
                        'Plan selection opened.',
                      )
                    }
                  />
                </div>
              </div>

              {/* Payment Summary */}
              <div className="order-4 min-w-0 lg:order-none">
                <PaymentSummaryCard
                  summary={paymentSummary}
                  confirmed={confirmed}
                  onConfirm={() => {
                    setConfirmed(true)
                    setStatusMessage(
                      'Your appointment has been confirmed.',
                    )
                  }}
                />
              </div>
            </div>
          </div>
        </main>

        {/* Accessibility live region */}
        <p
          role="status"
          aria-live="polite"
          className="sr-only"
        >
          {statusMessage}
        </p>
      </div>
    </div>
  )
}