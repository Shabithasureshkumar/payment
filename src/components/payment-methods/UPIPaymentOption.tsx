import {
  BhimLogo,
  GooglePayLogo,
  PaytmLogo,
  PhonePeMark,
  UpiIcon,
} from '../brand/PaymentLogos'
import { PaymentOptionShell } from './PaymentOptionShell'

interface UPIPaymentOptionProps {
  selected: boolean
  onSelect: () => void
  selectedProvider?: string
  onSelectProvider?: (providerId: string) => void
  upiId?: string
  onChangeUpiId?: (id: string) => void
  error?: string | null
}

const chip =
  'flex h-[26px] shrink-0 items-center justify-center rounded-[5px] border bg-white px-2 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition hover:border-brand/40'

/** UPI option with its always-visible provider strip and interactive UPI ID input when selected. */
export function UPIPaymentOption({
  selected,
  onSelect,
  selectedProvider = 'gpay',
  onSelectProvider,
  upiId = 'alex.johnson@oksbi',
  onChangeUpiId,
  error,
}: UPIPaymentOptionProps) {
  return (
    <PaymentOptionShell
      id="upi"
      label="UPI Payment"
      icon={<UpiIcon className="size-[20px] text-brand" />}
      selected={selected}
      onSelect={onSelect}
      preview={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelect()
              onSelectProvider?.('gpay')
            }}
            aria-label="Select Google Pay"
            className={`${chip} w-11 ${selected && selectedProvider === 'gpay' ? 'border-brand ring-1 ring-brand' : 'border-gray-200'}`}
          >
            <GooglePayLogo className="h-[12px] w-full" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelect()
              onSelectProvider?.('phonepe')
            }}
            aria-label="Select PhonePe"
            className={`${chip} gap-1 px-2 ${selected && selectedProvider === 'phonepe' ? 'border-brand ring-1 ring-brand' : 'border-gray-200'}`}
          >
            <PhonePeMark className="size-[12px]" />
            <span className="font-sans text-[8.5px] font-bold text-ink-heading">PhonePe</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelect()
              onSelectProvider?.('paytm')
            }}
            aria-label="Select Paytm"
            className={`${chip} w-11 ${selected && selectedProvider === 'paytm' ? 'border-brand ring-1 ring-brand' : 'border-gray-200'}`}
          >
            <PaytmLogo className="h-[11px] w-full" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelect()
              onSelectProvider?.('bhim')
            }}
            aria-label="Select BHIM UPI"
            className={`${chip} w-11 ${selected && selectedProvider === 'bhim' ? 'border-brand ring-1 ring-brand' : 'border-gray-200'}`}
          >
            <BhimLogo className="h-[11px] w-full" />
          </button>
        </div>
      }
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="upi-id-input" className="font-sans text-[10.5px] font-bold uppercase tracking-[0.03em] text-ink-label">
          VPA / UPI ID
        </label>
        <div className="flex items-center gap-2">
          <input
            id="upi-id-input"
            value={upiId}
            onChange={(e) => onChangeUpiId?.(e.target.value)}
            placeholder="username@bank"
            className="h-[38px] flex-1 rounded-[10px] border border-[#E0DCED] bg-white px-3 font-sans text-xs text-ink placeholder:text-ink-placeholder focus:border-brand focus:outline-none"
          />
          <span className="shrink-0 rounded-lg bg-emerald-50 px-2.5 py-2 font-sans text-[10.5px] font-bold text-emerald-700">
            Verified
          </span>
        </div>
        {error && (
          <p className="font-sans text-[10.5px] font-medium text-rose-500">{error}</p>
        )}
      </div>
    </PaymentOptionShell>
  )
}
