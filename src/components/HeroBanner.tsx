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
      className="
        relative
        flex
        w-full
        items-center
        overflow-hidden
        rounded-[20px]
        bg-[linear-gradient(94deg,#B18CFF_0%,#5C24FF_100%)]
        px-5
        py-4

        sm:py-[18px]

        lg:h-[113px]
        lg:max-w-[512px]
        lg:rounded-[25px]
        lg:px-[23px]
        lg:py-[20px]
      "
      aria-labelledby="hero-heading"
    >
      <div className="flex min-w-0 max-w-[68%] flex-col gap-[3px]">
        <h1
          id="hero-heading"
          className="
            font-heading
            text-[21px]
            leading-[25px]
            font-bold
            tracking-[-0.5px]
            text-white

            sm:text-[23px]

            lg:text-[25px]
            lg:leading-[29px]
            lg:tracking-[-1px]
          "
        >
          {title}
        </h1>

        <p
          className="
            max-w-[330px]
            font-heading
            text-[10px]
            leading-[14px]
            font-normal
            text-white/90

            sm:text-[11px]
            sm:leading-[15px]

            lg:text-[11px]
            lg:leading-[16px]
          "
        >
          {subtitle}
        </p>
      </div>

      <img
        src={heroIllustration}
        alt=""
        aria-hidden="true"
        className="
          ml-auto
          size-[72px]
          shrink-0
          object-contain

          sm:size-[82px]

          lg:size-[100px]
        "
      />
    </section>
  )
}