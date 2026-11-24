export default function Hero() {
  return (
    <section id="hero" className="relative isolate flex min-h-[calc(100svh-var(--header-h))] items-end overflow-hidden bg-neutral-800">
      <video
        className="absolute inset-0 -z-10 size-full object-cover"
        src="/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-[1150px] px-5 pb-8 md:pb-14">
        <div className="max-w-[520px] rounded-xl bg-black/45 p-5 text-white backdrop-blur-md sm:p-6 md:p-8">
          <h1 className="text-[36px] leading-[1.1] tracking-[-0.04em] sm:text-[44px] md:text-[64px]">
            <span className="block">Your vision.</span>
            <span className="block">our expertise.</span>
          </h1>
          <p className="mt-4 max-w-[450px] text-[18px] leading-[1.4] tracking-[-0.02em]">
            Experience the difference that 29+ years of construction expertise can make.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-block rounded-full bg-accent px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-accent-hover"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
