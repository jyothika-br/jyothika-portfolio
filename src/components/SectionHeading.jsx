export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl mb-12 ${alignment}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-cyan-300 mb-3 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-6 bg-cyan-400/70" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-slate-300/90 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
