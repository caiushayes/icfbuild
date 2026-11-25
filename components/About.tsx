import Image from "next/image";
import { site } from "@/lib/content";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const areaList = `${site.areaServed.slice(0, -1).join(", ")}, and ${site.areaServed.at(-1)}`;

export default function About() {
  return (
    <section id="aboutus" className="mx-auto w-full max-w-[1150px] px-5 py-16 md:py-24">
      <div className="grid items-center gap-10 md:grid-cols-[499px_1fr] md:gap-16">
        <Reveal>
          <Image
            src="/images/about.jpg"
            alt="Worker building an ICF foundation"
            width={1440}
            height={1440}
            className="aspect-square w-full rounded-xl object-cover"
          />
        </Reveal>

        <Reveal delay={100} className="flex flex-col gap-6">
          <SectionLabel>About</SectionLabel>
          <h2 className="text-[40px] leading-[1.3] tracking-[-0.03em]">Who We Are</h2>
          <div className="flex flex-col gap-4 text-[16px] leading-6 tracking-[-0.02em] text-muted">
            <p>
              VB Concrete &amp; ICF Structures is a family-owned and operated business that has been providing
              high-quality ICF installations and concrete contracting services.
            </p>
            <p>
              With over 29 years of experience in the ICF and concrete industry, we specialize in delivering
              high-quality, energy-efficient structures that offer superior performance and lasting value. Our team
              of experts is made up of highly skilled professionals who are dedicated to providing exceptional
              craftsmanship and outstanding customer service.
            </p>
            <p>We proudly serve {areaList}.</p>
            <p>
              Our target audience includes residential and commercial clients who are looking for durable and
              energy-efficient construction solutions.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
