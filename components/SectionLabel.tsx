export default function SectionLabel({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-2 text-[14px] tracking-[-0.02em] text-muted">
      <span className="size-[7px] rounded-full bg-navy" aria-hidden="true" />
      {children}
    </p>
  );
}
