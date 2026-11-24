import Image from "next/image";

// Desktop display sizes; mobile ~65% via static Tailwind classes (JIT-safe).
const logos = [
  { w: 163, h: 116, className: "h-[75px] w-[106px] md:h-[116px] md:w-[163px]" },
  { w: 182, h: 182, className: "h-[118px] w-[118px] md:h-[182px] md:w-[182px]" },
  { w: 257, h: 66, className: "h-[43px] w-[167px] md:h-[66px] md:w-[257px]" },
  { w: 149, h: 120, className: "h-[78px] w-[97px] md:h-[120px] md:w-[149px]" },
] as const;

export default function Partners() {
  // Render the set twice so the marquee loops seamlessly.
  const track = [...logos, ...logos];

  return (
    <section aria-labelledby="partners-title" className="pb-16 md:pb-24">
      <h2 id="partners-title" className="mb-8 text-center text-[16px] tracking-[-0.02em] text-muted">
        A few trusted companies
      </h2>
      <div className="marquee mx-auto max-w-[1150px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="marquee-track flex w-max items-center">
          {track.map((logo, i) => (
            <li
              key={i}
              className="flex shrink-0 items-center justify-center px-5 md:px-8"
              aria-hidden={i >= logos.length}
            >
              <Image
                src={`/partners/${(i % logos.length) + 1}.png`}
                alt=""
                width={logo.w}
                height={logo.h}
                className={`object-contain ${logo.className}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
