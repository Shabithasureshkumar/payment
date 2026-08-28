import type {
  CardBrand,
  CardDetails,
  CardValidationErrors,
  PaymentMethodId,
} from '../types/payment'
import { CreditDebitCardOption } from './payment-methods/CreditDebitCardOption'
import { DigitalWalletOption } from './payment-methods/DigitalWalletOption'
import { NetBankingOption } from './payment-methods/NetBankingOption'
import { UPIPaymentOption } from './payment-methods/UPIPaymentOption'

interface PaymentMethodCardProps {
  selectedMethod: PaymentMethodId
  onSelectMethod: (method: PaymentMethodId) => void
  card: CardDetails
  onCardChange: (patch: Partial<CardDetails>) => void
  cardErrors?: CardValidationErrors
  cardBrand?: CardBrand
  showCvv?: boolean
  onToggleShowCvv?: () => void
  selectedUpiProvider?: string
  onSelectUpiProvider?: (providerId: string) => void
  upiId?: string
  onChangeUpiId?: (id: string) => void
  upiError?: string | null
  selectedBank?: string
  onSelectBank?: (bankId: string) => void
  selectedWallet?: string
  onSelectWallet?: (walletId: string) => void
}

export function PaymentMethodCard({
  selectedMethod,
  onSelectMethod,
  card,
  onCardChange,
  cardErrors,
  cardBrand,
  showCvv,
  onToggleShowCvv,
  selectedUpiProvider,
  onSelectUpiProvider,
  upiId,
  onChangeUpiId,
  upiError,
  selectedBank,
  onSelectBank,
  selectedWallet,
  onSelectWallet,
}: PaymentMethodCardProps) {
  return (
    <section
      aria-labelledby="payment-method-heading"
      className="
        relative
        flex flex-col
        gap-3
        overflow-hidden
        rounded-[22px]
        border border-brand-line/60
        bg-white
        p-4
        shadow-[0_4px_24px_rgba(59,130,246,0.04)]
        sm:p-5
      "
    >
      {/* Subtle purple background aura matching design */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-16
          bottom-0
          size-40
          rounded-full
          bg-brand/5
          blur-[50px]
        "
      />

      <h2
        id="payment-method-heading"
        className="
          relative
          font-heading
          text-[14px]
          leading-[20px]
          font-bold
          text-ink-title
          sm:text-[15px]
        "
      >
        Payment method
      </h2>

      <div className="relative flex flex-col gap-2.5">
        {/* UPI Option */}
        <UPIPaymentOption
          selected={selectedMethod === 'upi'}
          onSelect={() => onSelectMethod('upi')}
          selectedProvider={selectedUpiProvider}
          onSelectProvider={onSelectUpiProvider}
          upiId={upiId}
          onChangeUpiId={onChangeUpiId}
          error={upiError}
        />

        {/* Credit / Debit Card Option */}
        <CreditDebitCardOption
          selected={selectedMethod === 'card'}
          onSelect={() => onSelectMethod('card')}
          card={card}
          onCardChange={onCardChange}
          errors={cardErrors}
          cardBrand={cardBrand}
          showCvv={showCvv}
          onToggleShowCvv={onToggleShowCvv}
        />

        {/* Net Banking & Wallet Compact Options */}
        <div className="flex flex-col gap-2">
          <NetBankingOption
            selected={selectedMethod === 'netbanking'}
            onSelect={() => onSelectMethod('netbanking')}
            selectedBank={selectedBank}
            onSelectBank={onSelectBank}
          />

          <DigitalWalletOption
            selected={selectedMethod === 'wallet'}
            onSelect={() => onSelectMethod('wallet')}
            selectedWallet={selectedWallet}
            onSelectWallet={onSelectWallet}
          />
        </div>
      </div>
    </section>
  )
}