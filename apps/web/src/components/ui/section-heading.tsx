interface SectionHeadingProps {
  title: string
  light?: boolean
  className?: string
}

export function SectionHeading({ title, light = false, className = '' }: SectionHeadingProps) {
  return (
    <div
      className={[
        'flex items-center gap-2.5 text-xl font-extrabold pb-3 mb-6 border-b-[3px]',
        light ? 'text-white border-white/20' : 'text-[#1d1d1d] border-[#e9e9e9]',
        className,
      ].join(' ')}
    >
      <span
        className={[
          'inline-block w-1.25 h-5.5 rounded-[3px] shrink-0',
          light ? 'bg-white' : 'bg-brand',
        ].join(' ')}
      />
      {title}
    </div>
  )
}
