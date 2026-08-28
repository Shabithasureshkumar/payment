import { Bell, Search, Settings } from 'lucide-react'
import type { StaffMember } from '../types/payment'

interface DoctorHeaderProps {
  user: StaffMember
}

/**
 * Mobile & Desktop Header utilities.
 * Layout:
 * Mobile:  [ 🔍 ] [ 🔔 ] [ Avatar David Brock / General Physician ]
 * Desktop: [ 🔍 ] [ ⚙️ ] [ 🔔 ] [ Avatar David Brock / General Physician ]
 */
export function DoctorHeader({ user }: DoctorHeaderProps) {
  return (
    <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 xl:gap-6">
      {/* Utility Action Buttons */}
      <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-2.5">
        {/* Search button (Always visible on mobile & desktop) */}
        <button
          type="button"
          aria-label="Search"
          className="
            flex
            size-8
            items-center
            justify-center
            rounded-full
            bg-[#E5E9EE]
            text-[#4A5568]
            shadow-xs
            transition
            hover:brightness-95
            active:scale-95
            sm:size-10
            lg:size-[42px]
          "
        >
          <Search
            className="size-4 sm:size-[18px] lg:size-[19px]"
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </button>

        {/* Settings button (Hidden on narrow mobile, visible on sm and up) */}
        <button
          type="button"
          aria-label="Settings"
          className="
            hidden
            size-9
            items-center
            justify-center
            rounded-full
            border
            border-black/[0.06]
            bg-white
            text-[#4A5568]
            shadow-xs
            transition
            hover:brightness-95
            active:scale-95
            sm:flex
            lg:size-[42px]
          "
        >
          <Settings
            className="size-4 sm:size-[18px] lg:size-[19px]"
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>

        {/* Notifications button (Always visible on mobile & desktop) */}
        <button
          type="button"
          aria-label="Notifications"
          className="
            flex
            size-8
            items-center
            justify-center
            rounded-full
            border
            border-black/[0.06]
            bg-white
            text-[#4A5568]
            shadow-xs
            transition
            hover:brightness-95
            active:scale-95
            sm:size-10
            lg:size-[42px]
          "
        >
          <Bell
            className="size-4 sm:size-[18px] lg:size-[19px]"
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* User Profile info */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        <img
          src={user.avatarUrl}
          alt={`Profile of ${user.name}`}
          className="size-8 shrink-0 rounded-full border border-black/[0.12] object-cover sm:size-10 lg:size-[42px]"
        />
        <div className="flex flex-col">
          <span className="font-nav text-[11.5px] leading-tight font-bold text-ink-title sm:text-[13px] whitespace-nowrap">
            {user.name}
          </span>
          <span className="font-nav text-[9.5px] leading-tight font-medium text-ink-soft sm:text-[11px] whitespace-nowrap">
            {user.role}
          </span>
        </div>
      </div>
    </div>
  )
}
