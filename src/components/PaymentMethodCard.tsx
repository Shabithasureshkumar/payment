import type {
  CardDetails,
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
}

export function PaymentMethodCard({
  selectedMethod,
  onSelectMethod,
  card,
  onCardChange,
}: PaymentMethodCardProps) {
  return (
    <section
      aria-labelledby="payment-method-heading"
      className="
        relative
        flex flex-col
        gap-3
        overflow-hidden
        rounded-[20px]
        border border-brand-violet/20
        bg-white
        p-4
        shadow-[0_40px_60px_-15px_rgba(59,130,246,0.08)]

        sm:rounded-[22px]
        sm:p-5
      "
    >
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-16
          bottom-0
          size-40
          rounded-full
          bg-brand-violet/10
          blur-[50px]
        "
      />

      <h2
        id="payment-method-heading"
        className="
          relative
          font-heading
          text-[15px]
          leading-[21px]
          font-semibold
          text-ink-heading

          sm:text-[16px]
          sm:leading-[22px]
        "
      >
        Payment method
      </h2>

      <div className="relative flex flex-col gap-2.5">
        <UPIPaymentOption
          selected={selectedMethod === 'upi'}
          onSelect={() => onSelectMethod('upi')}
        />

        <CreditDebitCardOption
          selected={selectedMethod === 'card'}
          onSelect={() => onSelectMethod('card')}
          card={card}
          onCardChange={onCardChange}
        />

        <div className="flex flex-col gap-2">
          <NetBankingOption
            selected={selectedMethod === 'netbanking'}
            onSelect={() =>
              onSelectMethod('netbanking')
            }
          />

          <DigitalWalletOption
            selected={selectedMethod === 'wallet'}
            onSelect={() =>
              onSelectMethod('wallet')
            }
          />
        </div>
      </div>
    </section>
  )
}