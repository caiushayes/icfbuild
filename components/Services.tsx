import Image from "next/image";
import { services } from "@/lib/content";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Services() {
  return (
    <section id="service" className="mx-auto w-full max-w-[1150px] px-5 pb-16 md:pb-24">
      <Reveal className="flex flex-col gap-4">
        <SectionLabel>Services</SectionLabel>
        <h2 className="text-[40px] leading-[1.2] tracking-[-0.03em] md:text-[44px]">Our Services</h2>
      </Reveal>

      <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <li key={s.title}>
            <Reveal delay={(i % 4) * 80} className="flex flex-col gap-3">
              <Image
                src={`/icons/${i + 1}.png`}
                alt={s.iconAlt}
                width={44}
                height={44}
                className="size-11"
              />
              <h3 className="text-[20px] font-medium leading-7">{s.title}</h3>
              <p className="text-[14px] leading-[1.4] tracking-[-0.02em] text-muted">{s.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
