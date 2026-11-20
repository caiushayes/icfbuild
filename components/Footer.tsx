import Image from "next/image";
import { navLinks, site } from "@/lib/content";
import { InstagramIcon } from "./Icons";

export default function Footer() {
  const links = [...navLinks.map((l) => (l.label === "Testimonial" ? { ...l, label: "Testimonials" } : l)), { label: "Contact", href: "#contact" }];

  return (
    <footer className="bg-surface">
      <div className="mx-auto grid max-w-[1150px] gap-10 px-5 py-14 md:grid-cols-[1fr_1fr_auto] md:gap-16">
        <div className="flex flex-col gap-6">
          <Image src="/images/logo.png" alt="VB Concrete & ICF Structures" width={80} height={80} />
          <div className="flex flex-col gap-1.5">
            <h4 className="text-[18px] font-medium">Contact</h4>
            <a href={`mailto:${site.email}`} className="w-fit text-[13px] underline">
              {site.email}
            </a>
            <a href={site.phoneHref} className="w-fit text-[13px] underline">
              {site.phone}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 md:pt-[104px]">
          <h4 className="text-[18px] font-medium">Business Hours</h4>
          <p className="text-[13px]">{site.hours.days}</p>
          <p className="text-[13px]">{site.hours.time}</p>
        </div>

        <div className="flex flex-col justify-between gap-8 md:items-end">
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramIcon className="size-6" />
          </a>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2 text-[14px]">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:underline">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
