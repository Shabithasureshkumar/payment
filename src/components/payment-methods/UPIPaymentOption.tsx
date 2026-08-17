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
}

const chip =
  'flex h-6 shrink-0 items-center justify-center rounded-[4px] bg-white px-2 shadow-[0_4px_18px_rgba(0,0,0,0.10)]'

/** UPI option with its always-visible provider strip. */
export function UPIPaymentOption({ selected, onSelect }: UPIPaymentOptionProps) {
  return (
    <PaymentOptionShell
      id="upi"
      label="UPI Payment"
      icon={<UpiIcon className="size-[19px]" />}
      selected={selected}
      onSelect={onSelect}
      preview={
        <ul className="flex flex-wrap items-center gap-3">
          <li className={`${chip} w-10`}>
            <GooglePayLogo className="h-[11px] w-full" />
          </li>
          <li className={`${chip} gap-1`}>
            <PhonePeMark className="size-[11px]" />
            <span className="font-sans text-[8px] font-bold text-ink-heading">PhonePe</span>
          </li>
          <li className={`${chip} w-10`}>
            <PaytmLogo className="h-[10px] w-full" />
          </li>
          <li className={`${chip} w-10`}>
            <BhimLogo className="h-[10px] w-full" />
          </li>
        </ul>
      }
    />
  )
}
