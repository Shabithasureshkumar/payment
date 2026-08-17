import { Bell, Search, Settings } from 'lucide-react'
import type { StaffMember } from '../types/payment'

interface DoctorHeaderProps {
  user: StaffMember
}

const actions = [
  { id: 'search', label: 'Search', Icon: Search, tinted: true },
  { id: 'settings', label: 'Settings', Icon: Settings, tinted: false },
  { id: 'notifications', label: 'Notifications', Icon: Bell, tinted: false },
] as const

/** Header utilities (search / settings / alerts) plus the signed-in clinician. */
export function DoctorHeader({ user }: DoctorHeaderProps) {
  return (
    <div className="flex items-center gap-3 sm:gap-4 lg:gap-[29px]">
      <div className="flex items-center gap-2 lg:gap-[10px]">
        {actions.map(({ id, label, Icon, tinted }) => (
          <button
            key={id}
            type="button"
            aria-label={label}
            className={`flex size-10 items-center justify-center rounded-full text-ink-nav transition hover:brightness-95 lg:size-[52px] ${
              tinted ? 'bg-[#DDE2E8]' : 'bg-white'
            } ${id === 'search' ? '' : 'hidden sm:flex'}`}
          >
            <Icon className="size-[18px] lg:size-[22px]" strokeWidth={2} aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2.5 lg:gap-[10px]">
        <img
          src={user.avatarUrl}
          alt=""
          className="size-9 shrink-0 rounded-full border border-black/[0.15] object-cover lg:size-[41px]"
        />
        {/* Hidden in the lg range only: there the full nav pill claims the row. */}
        <div className="hidden flex-col gap-0.5 sm:flex lg:hidden xl:flex">
          <span className="font-nav text-[12px] leading-tight font-semibold whitespace-nowrap text-ink-nav">
            {user.name}
          </span>
          <span className="font-nav text-[10px] leading-tight font-semibold whitespace-nowrap text-ink-nav/50">
            {user.role}
          </span>
        </div>
      </div>
    </div>
  )
}
