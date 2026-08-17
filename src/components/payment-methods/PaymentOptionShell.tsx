import { ChevronDown, ChevronRight, ChevronUp } from 'lucide-react'
import type { ReactNode } from 'react'

interface PaymentOptionShellProps {
  id: string
  label: string
  icon: ReactNode
  selected: boolean
  onSelect: () => void
  /** Compact rows (Net Banking / Digital Wallet) use lighter chrome. */
  variant?: 'panel' | 'row'
  /** Always-visible content under the header, e.g. the UPI provider strip. */
  preview?: ReactNode
  /** Body revealed only while the option is selected. */
  children?: ReactNode
}

/**
 * Shared chrome for every payment option: a full-width clickable header row,
 * an optional always-on preview, and a body shown only while selected. Only the
 * selected option carries the active purple border.
 */
export function PaymentOptionShell({
  id,
  label,
  icon,
  selected,
  onSelect,
  variant = 'panel',
  preview,
  children,
}: PaymentOptionShellProps) {
  const panelId = `${id}-panel`
  const isPanel = variant === 'panel'

  const surface = selected
    ? 'border-2 border-[#5E00BD]/40 bg-white/60'
    : isPanel
      ? 'border-2 border-[#727785]/10 bg-[#FAFAFA]/[0.88]'
      : 'border-2 border-[#727785]/10 bg-white/25'

  return (
    <div
      className={`${isPanel ? 'rounded-[16px] p-4' : 'rounded-[12px] px-3 py-[12px]'} ${surface} transition-colors`}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-expanded={children ? selected : undefined}
        aria-controls={children ? panelId : undefined}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className="flex items-center gap-3">
          <span className="flex shrink-0 items-center justify-center text-ink-heading">{icon}</span>
          <span
            className={`font-sans text-ink-heading ${
              isPanel ? 'text-[15px] font-bold sm:text-[16px]' : 'text-[14px] font-medium'
            }`}
          >
            {label}
          </span>
        </span>

        {isPanel ? (
          selected ? (
            <ChevronUp className="size-[18px] shrink-0 text-ink-heading" aria-hidden="true" />
          ) : (
            <ChevronDown className="size-[18px] shrink-0 text-ink-heading" aria-hidden="true" />
          )
        ) : selected ? (
          <ChevronDown className="size-[18px] shrink-0 text-ink-heading" aria-hidden="true" />
        ) : (
          <ChevronRight className="size-[18px] shrink-0 text-ink-heading" aria-hidden="true" />
        )}
      </button>

      {preview && <div className="pt-3">{preview}</div>}

      {children && selected && (
        <div id={panelId} className="pt-4">
          {children}
        </div>
      )}
    </div>
  )
}
