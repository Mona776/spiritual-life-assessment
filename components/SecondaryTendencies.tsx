type SecondaryTendenciesProps = {
  items: string[];
};

export function SecondaryTendencies({ items }: SecondaryTendenciesProps) {
  if (items.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-display text-2xl text-primary shrink-0">次级倾向</h2>
        <div className="editorial-divider flex-1" />
      </div>
      <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
        以下短语来自维度高/低倾向，用于补充主画像，不作为第二套固定类型名。
      </p>
      <ul className="flex flex-wrap gap-3">
        {items.map((item) => (
          <li
            key={item}
            className="px-4 py-2 rounded-full border border-outline-variant/60 bg-surface-container-low text-sm text-on-surface-variant"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
