interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const alignClass = isCenter ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`max-w-3xl flex flex-col ${alignClass} ${className}`}>
      {kicker ? (
        <p className="text-xs font-bold tracking-wider uppercase text-[#217B3F] dark:text-[#63A838] mb-3">
          {kicker}
        </p>
      ) : null}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.14] tracking-tight text-[#164059] dark:text-[#F9FAFB]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
