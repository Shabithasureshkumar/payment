import { BookingDetailsCard } from '../components/BookingDetailsCard'
import {
  DashboardNavigation,
  MobileNavigationPanel,
} from '../components/DashboardNavigation'
import { DoctorHeader } from '../components/DoctorHeader'
import { HeroBanner } from '../components/HeroBanner'
import { BookingSuccessModal } from '../components/modals/BookingSuccessModal'
import { ChangePlanModal } from '../components/modals/ChangePlanModal'
import { EditBookingModal } from '../components/modals/EditBookingModal'
import { PaymentMethodCard } from '../components/PaymentMethodCard'
import { PaymentSummaryCard } from '../components/PaymentSummaryCard'
import { PromoCodeCard } from '../components/PromoCodeCard'
import { SubscriptionPlanCard } from '../components/SubscriptionPlanCard'
import { currentUser, navItems } from '../data/paymentData'
import { usePaymentBooking } from '../hooks/usePaymentBooking'

export function PaymentPage() {
  const {
    activeNav,
    setActiveNav,
    mobileMenuOpen,
    setMobileMenuOpen,

    // Doctor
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

    // Bank & Wallet
    selectedBank,
    setSelectedBank,
    selectedWallet,
    setSelectedWallet,

    // Summary Calculations
    paymentSummary,

    // Confirmation
    isSubmitting,
    confirmedAppointment,
    isSuccessModalOpen,
    setIsSuccessModalOpen,
    handleConfirmAppointment,
    statusMessage,
  } = usePaymentBooking()

  return (
    <div className="min-h-screen bg-[#F3F3F4] text-ink antialiased selection:bg-brand-tint selection:text-brand">
      {/* =====================================================
          PAGE CONTAINER
         ===================================================== */}
      <div
        className="
          mx-auto
          w-full
          max-w-[1360px]
          px-3.5
          py-3.5
          sm:px-6
          sm:py-5
          lg:px-8
          lg:py-6
        "
      >
        {/* ===================================================
            TOP HEADER BAR
           =================================================== */}
        <header className="relative">
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            {/* Nav pills */}
            <div>
              <DashboardNavigation
                items={navItems}
                activeId={activeNav}
                onSelect={(id) => {
                  setActiveNav(id)
                  setMobileMenuOpen(false)
                }}
                mobileMenuOpen={mobileMenuOpen}
                onToggleMobileMenu={() => setMobileMenuOpen((open) => !open)}
              />
            </div>

            {/* Utility actions + Profile */}
            <DoctorHeader user={currentUser} />
          </div>

          {/* Mobile Drawer Menu */}
          <MobileNavigationPanel
            items={navItems}
            activeId={activeNav}
            onSelect={(id) => {
              setActiveNav(id)
              setMobileMenuOpen(false)
            }}
            open={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
          />
        </header>

        {/* ===================================================
            MAIN CONTENT AREA
           =================================================== */}
        <main className="mt-4 sm:mt-5 lg:mt-6">
          <div
            className="
              flex
              flex-col
              gap-4
              lg:flex-row
              lg:items-start
              lg:gap-5
            "
          >
            {/* =================================================
                LEFT COLUMN (Hero + Booking Details + Payment Methods)
               ================================================= */}
            <div
              className="
                flex
                w-full
                flex-col
                gap-4
                lg:w-[41%]
                lg:shrink-0
                lg:gap-4
              "
            >
              {/* 1. Hero Banner */}
              <HeroBanner
                title="Booking confirmation"
                subtitle="Consult and get better with top specialists powered by AI"
              />

              {/* 2. Doctor Booking Details Card */}
              <BookingDetailsCard
                doctor={doctor}
                onEditBooking={() => setIsEditBookingOpen(true)}
              />

              {/* 3. Payment Method Card */}
              <PaymentMethodCard
                selectedMethod={selectedMethod}
                onSelectMethod={setSelectedMethod}
                card={card}
                onCardChange={handleCardChange}
                cardErrors={cardErrors}
                cardBrand={cardBrand}
                showCvv={showCvv}
                onToggleShowCvv={() => setShowCvv((prev) => !prev)}
                selectedUpiProvider={selectedUpiProvider}
                onSelectUpiProvider={setSelectedUpiProvider}
                upiId={upiId}
                onChangeUpiId={setUpiId}
                upiError={upiError}
                selectedBank={selectedBank}
                onSelectBank={setSelectedBank}
                selectedWallet={selectedWallet}
                onSelectWallet={setSelectedWallet}
              />
            </div>

            {/* =================================================
                RIGHT COLUMN (Promo + Plan + Payment Summary)
               ================================================= */}
            <div
              className="
                flex
                w-full
                flex-1
                flex-col
                gap-4
                lg:gap-4
              "
            >
              {/* Top Row: Promo Code + Subscription Plan */}
              <div
                className="
                  grid
                  grid-cols-1
                  gap-3.5
                  sm:grid-cols-2
                  sm:gap-4
                "
              >
                {/* Promo Code Card */}
                <PromoCodeCard
                  promo={promo}
                  value={promoInput}
                  onValueChange={setPromoInput}
                  onApply={handleApplyPromo}
                  onRemove={handleRemovePromo}
                  error={promoError}
                  isLoading={isApplyingPromo}
                />

                {/* Subscription Plan Card */}
                <SubscriptionPlanCard
                  plan={selectedPlan}
                  onChangePlan={() => setIsChangePlanOpen(true)}
                />
              </div>

              {/* Bottom: Payment Summary Card */}
              <PaymentSummaryCard
                summary={paymentSummary}
                onConfirm={handleConfirmAppointment}
                isSubmitting={isSubmitting}
                confirmed={confirmedAppointment !== null}
              />
            </div>
          </div>
        </main>

        {/* Accessibility Announcement Region */}
        <p
          role="status"
          aria-live="polite"
          className="sr-only"
        >
          {statusMessage}
        </p>
      </div>

      {/* =====================================================
          INTERACTIVE MODALS
         ===================================================== */}
      <EditBookingModal
        isOpen={isEditBookingOpen}
        onClose={() => setIsEditBookingOpen(false)}
        doctor={doctor}
        onSave={handleUpdateDoctorBooking}
      />

      <ChangePlanModal
        isOpen={isChangePlanOpen}
        onClose={() => setIsChangePlanOpen(false)}
        currentPlan={selectedPlan}
        onSelectPlan={handleSelectPlan}
      />

      <BookingSuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        appointment={confirmedAppointment}
      />
    </div>
  )
}