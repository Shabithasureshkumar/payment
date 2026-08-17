import { ShieldCheck } from 'lucide-react'
import { formatCurrency } from '../data/paymentData'
import type { PaymentSummary } from '../types/payment'

interface PaymentSummaryCardProps {
  summary: PaymentSummary
  onConfirm: () => void
  confirmed: boolean
}

export function PaymentSummaryCard({
  summary,
  onConfirm,
  confirmed,
}: PaymentSummaryCardProps) {
  return (
    <section
      aria-labelledby="payment-summary-heading"
      className="
        flex flex-col
        rounded-[20px]
        border border-white/40
        bg-white/70
        p-5
        shadow-[0_9px_37px_rgba(79,70,229,0.05)]
        backdrop-blur-xl

        sm:rounded-[24px]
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
          font-semibold
          text-ink

          sm:text-[18px]
          sm:leading-[25px]
        "
      >
        Payment Summary
      </h2>

      {/* FEES */}
      <dl className="mt-5 flex flex-col gap-3.5 sm:gap-4">
        {summary.lines.map((line) => (
          <div
            key={line.id}
            className="flex min-w-0 items-center justify-between gap-5"
          >
            <dt
              className={`
                min-w-0
                font-sans
                text-[12px]
                leading-[18px]
                sm:text-[13px]
                sm:leading-[19px]
                ${
                  line.isDiscount
                    ? 'text-brand-violet'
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
                text-[12px]
                leading-[18px]
                font-medium
                sm:text-[13px]
                sm:leading-[19px]
                ${
                  line.isDiscount
                    ? 'text-brand-violet'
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

        {/* TOTAL */}
        <div
          className="
            mt-1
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
                text-[10px]
                leading-[15px]
                font-semibold
                tracking-[0.06em]
                text-ink-body
                uppercase

                sm:text-[11px]
              "
            >
              Total to pay
            </dt>

            <dd
              className="
                font-heading
                text-[17px]
                leading-[23px]
                font-semibold
                text-ink

                sm:text-[18px]
              "
            >
              {formatCurrency(summary.total)}
            </dd>
          </div>

          <span
            className="
              shrink-0
              rounded-[8px]
              bg-saved-bg
              px-2.5
              py-1
              font-sans
              text-[10px]
              leading-[14px]
              font-medium
              text-saved-text
              uppercase

              sm:text-[11px]
            "
          >
            Saved {formatCurrency(summary.saved)}
          </span>
        </div>
      </dl>

      {/* CONFIRM */}
      <div className="mt-6 flex flex-col gap-3">
        <button
          type="button"
          onClick={onConfirm}
          aria-live="polite"
          className="
            h-[52px]
            w-full
            rounded-[13px]
            bg-[linear-gradient(91deg,#A36DFD_0%,#6D35FE_76%,#5C24FF_100%)]
            font-sans
            text-[15px]
            leading-[20px]
            font-bold
            text-white
            shadow-[0_10px_28px_rgba(92,36,255,0.25)]
            transition
            hover:brightness-105
            active:brightness-95

            sm:h-[56px]
            sm:text-[16px]
          "
        >
          {confirmed
            ? 'Appointment Confirmed'
            : 'Confirm Appointment'}
        </button>

        <p
          className="
            flex
            items-center
            justify-center
            gap-1.5
            font-sans
            text-[10px]
            leading-[15px]
            text-ink-body

            sm:text-[11px]
          "
        >
          <ShieldCheck
            className="size-[13px] shrink-0"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          Bank-level encryption &amp; HIPAA compliant
        </p>
      </div>
    </section>
  )
}