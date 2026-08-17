import { Pencil, Video } from 'lucide-react'
import type { Doctor } from '../types/payment'
import { StarRating } from './ui/StarRating'

interface BookingDetailsCardProps {
  doctor: Doctor
  onEditBooking: () => void
}

const tagTone = {
  success: 'bg-success-bg border-success-line text-success-text',
  info: 'bg-info-bg border-info-line text-info-text',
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
        rounded-[20px]
        border border-brand-line/70
        bg-white/70
        p-4
        shadow-[0_6px_26px_rgba(31,38,135,0.05)]
        backdrop-blur-lg

        sm:rounded-[22px]
        sm:p-5

        lg:p-5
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
            font-semibold
            text-ink-card

            sm:text-[15px]
            sm:leading-[21px]
          "
        >
          Booking Details
        </h2>

        <span
          className="
            flex shrink-0 items-center gap-1.5
            rounded-full
            bg-brand-tint-strong
            px-2.5
            py-1
            font-sans
            text-[9px]
            leading-[13px]
            font-semibold
            text-brand-violet

            sm:text-[10px]
          "
        >
          <Video
            className="size-3"
            strokeWidth={2}
            aria-hidden="true"
          />
          {doctor.consultationType}
        </span>
      </div>

      {/* DOCTOR */}
      <div
        className="
          mt-4
          flex items-center
          gap-3

          sm:mt-[14px]
          sm:gap-4
        "
      >
        <div
          className="
            size-[72px]
            shrink-0
            overflow-hidden
            rounded-[15px]
            border border-white/50
            bg-[#D4BBFF]/30

            sm:size-[86px]
            sm:rounded-[16px]
          "
        >
          <img
            src={doctor.avatarUrl}
            alt={`Portrait of ${doctor.name}`}
            className="size-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          {/* NAME */}
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <h3
              className="
                min-w-0
                font-sans
                text-[16px]
                leading-[21px]
                font-semibold
                tracking-[-0.2px]
                text-ink-title

                sm:text-[17px]
                sm:leading-[22px]
              "
            >
              {doctor.name}
            </h3>

            <span
              className="
                shrink-0
                rounded-full
                bg-[#3EBDFB]/20
                px-2
                py-[3px]
                font-sans
                text-[7.5px]
                leading-[10px]
                font-bold
                tracking-[0.55px]
                text-accent-cyan
                uppercase

                sm:text-[8px]
              "
            >
              {doctor.specialityBadge}
            </span>
          </div>

          {/* META + RATING */}
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            <span className="flex items-center gap-1.5">
              <span
                className="
                  font-sans
                  text-[9.5px]
                  leading-[14px]
                  font-medium
                  text-ink-meta

                  sm:text-[10px]
                "
              >
                {doctor.department}
              </span>

              <span
                aria-hidden="true"
                className="text-[9px] text-ink-meta/60"
              >
                •
              </span>

              <span
                className="
                  font-sans
                  text-[9.5px]
                  leading-[14px]
                  text-ink-meta

                  sm:text-[10px]
                "
              >
                {doctor.experience}
              </span>
            </span>

            <span className="flex items-center gap-1">
              <StarRating value={doctor.rating} />

              <span
                className="
                  font-sans
                  text-[9.5px]
                  leading-[14px]
                  font-bold
                  text-ink-strong

                  sm:text-[10px]
                "
              >
                {doctor.rating}
              </span>

              <span
                className="
                  font-sans
                  text-[8.5px]
                  leading-[13px]
                  text-ink-soft

                  sm:text-[9px]
                "
              >
                ({doctor.reviewCount} reviews)
              </span>
            </span>
          </div>

          {/* TAGS */}
          <ul className="flex flex-wrap items-center gap-1.5">
            {doctor.tags.map((tag) => (
              <li
                key={tag.label}
                className={`
                  rounded-[4px]
                  border
                  px-2
                  py-[2px]
                  font-sans
                  text-[8px]
                  leading-[12px]
                  font-medium
                  ${tagTone[tag.tone]}
                `}
              >
                {tag.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* EDIT */}
      <button
        type="button"
        onClick={onEditBooking}
        className="
          mt-4
          flex h-[36px] w-full
          items-center justify-center
          gap-1.5
          rounded-[12px]
          border border-[#5C24FF]/[0.12]
          bg-[linear-gradient(180deg,rgba(163,116,250,0.24)_0%,rgba(92,36,255,0.24)_100%)]
          font-heading
          text-[11px]
          leading-[16px]
          font-semibold
          text-brand
          transition
          hover:brightness-[0.97]

          sm:h-[38px]
          sm:text-[12px]
        "
      >
        <Pencil
          className="size-3"
          strokeWidth={2}
          aria-hidden="true"
        />
        Edit Booking Status
      </button>
    </section>
  )
}