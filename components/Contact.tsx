import { site } from "@/lib/content";
import ContactForm from "./ContactForm";
import { InstagramIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto w-full max-w-[1150px] px-5 pb-16 md:pb-24">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <Reveal className="flex flex-col gap-6">
          <SectionLabel>Contact</SectionLabel>
          <h2 className="text-[40px] leading-[1.2] tracking-[-0.03em] md:text-[44px]">Contact Us</h2>
          <p className="max-w-[420px] text-[18px] leading-[1.4] tracking-[-0.02em] text-muted">
            For any inquiries or to explore your vision further, we invite you to contact us in order to get a quote
            and consult with us further.
          </p>

          <dl className="mt-2 flex max-w-[420px] flex-col gap-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-[20px] font-medium">Email</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="text-[16px] text-muted hover:text-foreground">
                  {site.email}
                </a>
              </dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <dt className="text-[20px] font-medium">Telephone</dt>
              <dd>
                <a href={site.phoneHref} className="text-[16px] text-muted hover:text-foreground">
                  {site.phone}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex items-center gap-3">
            <h3 className="text-[20px] font-medium">Follow us</h3>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon className="size-6" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
