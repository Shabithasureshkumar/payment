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
    <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-4 xl:gap-6">
      {/* Utility Action Buttons */}
      <div className="flex items-center gap-2 lg:gap-2.5">
        {actions.map(({ id, label, Icon, tinted }) => (
          <button
            key={id}
            type="button"
            aria-label={label}
            className={`
              flex
              size-9
              items-center
              justify-center
              rounded-full
              text-ink-nav
              shadow-sm
              transition
              hover:brightness-95
              active:scale-95
              sm:size-10
              lg:size-[42px]
              ${
                tinted
                  ? 'bg-[#E5E9EE] text-[#4A5568]'
                  : 'border border-black/[0.06] bg-white text-[#4A5568]'
              }
              ${id === 'search' ? '' : 'hidden sm:flex'}
            `}
          >
            <Icon
              className="size-[17px] lg:size-[19px]"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>

      {/* User Profile info */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <img
          src={user.avatarUrl}
          alt={`Profile of ${user.name}`}
          className="size-9 shrink-0 rounded-full border border-black/[0.12] object-cover sm:size-10 lg:size-[42px]"
        />
        <div className="flex flex-col">
          <span className="font-nav text-[12px] leading-tight font-bold text-ink-title sm:text-[13px]">
            {user.name}
          </span>
          <span className="font-nav text-[10px] leading-tight font-medium text-ink-soft sm:text-[11px]">
            {user.role}
          </span>
        </div>
      </div>
    </div>
  )
}
