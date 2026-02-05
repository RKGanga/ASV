type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

const SectionHeader = ({ eyebrow, title, description, align = 'left' }: SectionHeaderProps) => {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      <span className="badge">{eyebrow}</span>
      <h2 className="text-display text-3xl font-semibold text-ink md:text-4xl">{title}</h2>
      {description ? <p className="max-w-2xl text-base text-slate/80">{description}</p> : null}
    </div>
  );
};

export default SectionHeader;
