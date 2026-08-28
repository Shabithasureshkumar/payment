import { Loader2, ShieldCheck } from 'lucide-react'
import { formatCurrency } from '../data/paymentData'
import type { PaymentSummary } from '../types/payment'

interface PaymentSummaryCardProps {
  summary: PaymentSummary
  onConfirm: () => void
  isSubmitting?: boolean
  confirmed?: boolean
}

export function PaymentSummaryCard({
  summary,
  onConfirm,
  isSubmitting,
  confirmed,
}: PaymentSummaryCardProps) {
  return (
    <section
      aria-labelledby="payment-summary-heading"
      className="
        flex flex-col
        rounded-[24px]
        border border-white/60
        bg-white
        p-5
        shadow-[0_8px_30px_rgba(79,70,229,0.06)]
        sm:p-6
        lg:p-7
      "
    >
      {/* HEADING */}
      <h2
        id="payment-summary-heading"
        className="
          font-heading
          text-[17px]
          leading-[24px]
          font-bold
          text-ink
          sm:text-[18px]
          sm:leading-[25px]
        "
      >
        Payment Summary
      </h2>

      {/* FEES LIST */}
      <dl className="mt-4 flex flex-col gap-3 sm:gap-3.5">
        {summary.lines.map((line) => (
          <div
            key={line.id}
            className="flex min-w-0 items-center justify-between gap-4"
          >
            <dt
              className={`
                min-w-0
                font-sans
                text-[12.5px]
                leading-[18px]
                sm:text-[13.5px]
                sm:leading-[20px]
                ${
                  line.isDiscount
                    ? 'font-semibold text-brand'
                    : 'text-ink-body'
                }
              `}
            >
              {line.label}
            </dt>

            <dd
              className={`
                shrink-0
                font-sans
                text-[12.5px]
                leading-[18px]
                font-bold
                sm:text-[13.5px]
                sm:leading-[20px]
                ${
                  line.isDiscount
                    ? 'text-brand'
                    : 'text-ink'
                }
              `}
            >
              {line.isDiscount
                ? `- ${formatCurrency(line.amount)}`
                : formatCurrency(line.amount)}
            </dd>
          </div>
        ))}

        {/* TOTAL TO PAY ROW */}
        <div
          className="
            mt-1.5
            flex
            items-end
            justify-between
            gap-4
            border-t
            border-black/[0.08]
            pt-4
          "
        >
          <div className="flex flex-col gap-0.5">
            <dt
              className="
                font-sans
                text-[10.5px]
                leading-[14px]
                font-bold
                tracking-[0.08em]
                text-ink-label
                uppercase
                sm:text-[11px]
              "
            >
              TOTAL TO PAY
            </dt>

            <dd
              className="
                font-heading
                text-[19px]
                leading-[24px]
                font-bold
                tracking-tight
                text-ink
                sm:text-[21px]
              "
            >
              {formatCurrency(summary.total)}
            </dd>
          </div>

          {summary.saved > 0 && (
            <span
              className="
                shrink-0
                rounded-[8px]
                bg-[#DCFCE7]
                px-3
                py-1.5
                font-sans
                text-[10px]
                leading-[14px]
                font-bold
                tracking-[0.03em]
                text-[#15803D]
                uppercase
                sm:text-[11px]
              "
            >
              SAVED {formatCurrency(summary.saved)}
            </span>
          )}
        </div>
      </dl>

      {/* CONFIRM APPOINTMENT CTA */}
      <div className="mt-6 flex flex-col gap-3">
        <button
          type="button"
          onClick={onConfirm}
          disabled={isSubmitting}
          aria-live="polite"
          className="
            flex
            h-[52px]
            w-full
            items-center
            justify-center
            gap-2
            rounded-[14px]
            bg-[linear-gradient(91deg,#A36DFD_0%,#6D35FE_76%,#5C24FF_100%)]
            font-sans
            text-[15px]
            leading-[20px]
            font-bold
            text-white
            shadow-[0_10px_28px_rgba(92,36,255,0.28)]
            transition
            hover:brightness-105
            active:scale-[0.99]
            disabled:opacity-75
            disabled:cursor-not-allowed
            sm:h-[54px]
            sm:text-[16px]
          "
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-5 animate-spin text-white" />
              <span>Processing Payment...</span>
            </>
          ) : confirmed ? (
            'Appointment Confirmed'
          ) : (
            'Confirm Appointment'
          )}
        </button>

        {/* SECURITY FOOTER NOTE */}
        <p
          className="
            flex
            items-center
            justify-center
            gap-1.5
            font-sans
            text-[10.5px]
            leading-[15px]
            font-medium
            text-ink-soft
            sm:text-[11px]
          "
        >
          <ShieldCheck
            className="size-[14px] shrink-0 text-ink-soft"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Bank-level encryption &amp; HIPAA compliant</span>
        </p>
      </div>
    </section>
  )
}