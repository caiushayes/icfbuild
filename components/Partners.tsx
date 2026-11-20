import Image from "next/image";

// [width, height] of each logo as displayed
const logos: [number, number][] = [
  [163, 116],
  [182, 182],
  [257, 66],
  [149, 120],
];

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
          {track.map(([w, h], i) => (
            <li key={i} className="flex shrink-0 items-center justify-center px-8" aria-hidden={i >= logos.length}>
              <Image
                src={`/partners/${(i % logos.length) + 1}.png`}
                alt=""
                width={w}
                height={h}
                style={{ width: w, height: h }}
                className="object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
