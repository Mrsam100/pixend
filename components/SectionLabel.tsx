interface SectionLabelProps {
  text: string;
  light?: boolean;
}

export default function SectionLabel({ text, light = false }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-2 mb-8">
      <span className="inline-block w-2.5 h-2.5 bg-[#2563EB] flex-shrink-0" />
      <span
        className={`text-xs font-bold tracking-widest uppercase ${
          light ? "text-gray-400" : "text-gray-500"
        }`}
      >
        {text}
      </span>
    </div>
  );
}
