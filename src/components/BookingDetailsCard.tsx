import { Pencil, Video } from 'lucide-react'
import type { Doctor } from '../types/payment'
import { StarRating } from './ui/StarRating'

interface BookingDetailsCardProps {
  doctor: Doctor
  onEditBooking: () => void
}

const tagTone = {
  success: 'bg-[#ECFDF5] border-[#A7F3D0]/70 text-[#059669]',
  info: 'bg-[#EFF6FF] border-[#BFDBFE]/70 text-[#2563EB]',
} as const

export function BookingDetailsCard({
  doctor,
  onEditBooking,
}: BookingDetailsCardProps) {
  return (
    <section
      aria-labelledby="booking-details-heading"
      className="
        flex flex-col
        rounded-[22px]
        border border-brand-line/60
        bg-white
        p-4
        shadow-[0_4px_24px_rgba(31,38,135,0.04)]
        sm:p-5
      "
    >
      {/* HEADER */}
      <div className="flex items-center justify-between gap-3">
        <h2
          id="booking-details-heading"
          className="
            font-heading
            text-[14px]
            leading-[20px]
            font-bold
            text-ink-title
            sm:text-[15px]
          "
        >
          Booking Details
        </h2>

        <span
          className="
            flex shrink-0 items-center gap-1.5
            rounded-full
            bg-[#EFE8FF]
            px-2.5
            py-1
            font-sans
            text-[9px]
            leading-[13px]
            font-semibold
            text-brand
            sm:text-[10px]
          "
        >
          <Video
            className="size-3"
            strokeWidth={2.2}
            aria-hidden="true"
          />
          {doctor.consultationType}
        </span>
      </div>

      {/* DOCTOR INFO ROW */}
      <div
        className="
          mt-3.5
          flex items-center
          gap-3
          sm:gap-3.5
        "
      >
        <div
          className="
            size-[70px]
            shrink-0
            overflow-hidden
            rounded-[16px]
            border border-black/[0.06]
            bg-brand-tint/40
            sm:size-[80px]
          "
        >
          <img
            src={doctor.avatarUrl}
            alt={`Portrait of ${doctor.name}`}
            className="size-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1 sm:gap-1.5">
          {/* NAME + BADGE */}
          <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
            <h3
              className="
                min-w-0
                font-sans
                text-[15px]
                leading-[20px]
                font-bold
                tracking-[-0.2px]
                text-ink-title
                sm:text-[16px]
              "
            >
              {doctor.name}
            </h3>

            <span
              className="
                shrink-0
                rounded-full
                bg-[#E0F4FE]
                px-2
                py-[2px]
                font-sans
                text-[7.5px]
                leading-[10px]
                font-bold
                tracking-[0.4px]
                text-[#0284C7]
                uppercase
                sm:text-[8px]
              "
            >
              {doctor.specialityBadge}
            </span>
          </div>

          {/* META + RATING */}
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="flex items-center gap-1.5 font-sans text-[9px] leading-[14px] text-ink-meta sm:text-[10px]">
              <span className="font-medium text-ink-label">{doctor.department}</span>
              <span aria-hidden="true" className="text-ink-meta/40">•</span>
              <span>{doctor.experience}</span>
            </span>

            <span className="flex items-center gap-1">
              <StarRating value={doctor.rating} />
              <span className="font-sans text-[9.5px] font-bold text-ink-strong sm:text-[10px]">
                {doctor.rating}
              </span>
              <span className="font-sans text-[8.5px] text-ink-soft sm:text-[9px]">
                ({doctor.reviewCount} reviews)
              </span>
            </span>
          </div>

          {/* TAGS */}
          <ul className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {doctor.tags.map((tag) => (
              <li
                key={tag.label}
                className={`
                  rounded-[5px]
                  border
                  px-2
                  py-[1.5px]
                  font-sans
                  text-[8px]
                  leading-[12px]
                  font-semibold
                  ${tagTone[tag.tone]}
                `}
              >
                {tag.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* EDIT BUTTON */}
      <button
        type="button"
        onClick={onEditBooking}
        className="
          mt-3.5
          flex h-[36px] w-full
          items-center justify-center
          gap-1.5
          rounded-[12px]
          border border-brand/20
          bg-[linear-gradient(180deg,rgba(163,116,250,0.18)_0%,rgba(92,36,255,0.18)_100%)]
          font-heading
          text-[11.5px]
          leading-[16px]
          font-semibold
          text-brand
          transition
          hover:bg-[linear-gradient(180deg,rgba(163,116,250,0.25)_0%,rgba(92,36,255,0.25)_100%)]
          active:scale-[0.99]
          sm:h-[38px]
          sm:text-[12px]
        "
      >
        <Pencil
          className="size-3"
          strokeWidth={2.2}
          aria-hidden="true"
        />
        Edit Booking Status
      </button>
    </section>
  )
}