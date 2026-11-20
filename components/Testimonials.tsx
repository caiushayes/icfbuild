import Image from "next/image";
import { testimonials } from "@/lib/content";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

function Card({ quote, author, delay }: { quote: string; author: string; delay: number }) {
  return (
    <Reveal delay={delay}>
      <figure className="rounded-xl border-2 border-foreground bg-white p-4">
        <blockquote className="text-[15px] leading-[1.45] tracking-[-0.01em]">&ldquo;{quote}&rdquo;</blockquote>
        <figcaption className="mt-3 text-[12px] text-muted">- {author}</figcaption>
      </figure>
    </Reveal>
  );
}

export default function Testimonials() {
  const [joseph, ben, john, tom] = testimonials;

  return (
    <section id="testimonial" className="mx-auto w-full max-w-[1150px] px-5 pb-16 md:pb-24">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
        <Reveal className="flex max-w-[568px] flex-col gap-4">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="text-[40px] leading-[1.2] tracking-[-0.03em] md:text-[44px]">Client Testimonials</h2>
          <p className="text-[16px] leading-6 tracking-[-0.02em] text-muted">
            Discover why our customers trust VB Concrete &amp; ICF Structures to provide top-quality workmanship and
            customer service.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <Image
            src="/images/testimonial.jpg"
            alt="ICF wall framing on a winter job site"
            width={480}
            height={486}
            className="h-[205px] w-full rounded-xl object-cover md:w-[360px]"
          />
        </Reveal>
      </div>

      <div className="mx-auto mt-12 grid max-w-[640px] gap-6 md:max-w-[460px] md:grid-cols-2 lg:max-w-[560px]">
        <div className="flex flex-col gap-6">
          <Card {...joseph} delay={0} />
          <Card {...ben} delay={100} />
        </div>
        <div className="flex flex-col gap-6 md:pt-0">
          <Card {...john} delay={50} />
          <Card {...tom} delay={150} />
        </div>
      </div>
    </section>
  );
}
