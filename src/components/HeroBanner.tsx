import heroIllustration from '../assets/hero-booking.svg'

interface HeroBannerProps {
  title: string
  subtitle: string
}

export function HeroBanner({
  title,
  subtitle,
}: HeroBannerProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="
        relative
        flex
        w-full
        items-center
        justify-between
        overflow-hidden
        rounded-[22px]
        bg-[linear-gradient(94deg,#B18CFF_0%,#5C24FF_100%)]
        p-4
        shadow-[0_8px_24px_rgba(92,36,255,0.18)]
        sm:p-5
        lg:px-6
        lg:py-4
      "
    >
      <div className="flex min-w-0 max-w-[66%] flex-col gap-1 sm:gap-1.5">
        <h1
          id="hero-heading"
          className="
            font-heading
            text-[19px]
            leading-[24px]
            font-bold
            tracking-[-0.4px]
            text-white
            sm:text-[22px]
            sm:leading-[27px]
            lg:text-[23px]
            lg:leading-[28px]
          "
        >
          {title}
        </h1>

        <p
          className="
            font-heading
            text-[10px]
            leading-[14px]
            font-normal
            text-white/90
            sm:text-[11px]
            sm:leading-[15px]
          "
        >
          {subtitle}
        </p>
      </div>

      <div className="relative shrink-0">
        <img
          src={heroIllustration}
          alt=""
          aria-hidden="true"
          className="
            size-[70px]
            object-contain
            drop-shadow-sm
            sm:size-[80px]
            lg:size-[86px]
          "
        />
      </div>
    </section>
  )
}