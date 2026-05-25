import { MaterialIcon } from "./MaterialIcon";

const PRACTICE_ICONS = ["self_care", "edit_note", "park", "spa", "favorite"];

type PracticeCardProps = {
  practices: string[];
  philosophyLens?: string[];
};

export function PracticeCard({ practices, philosophyLens = [] }: PracticeCardProps) {
  return (
    <section className="mb-12">
      <div className="flex flex-col md:flex-row gap-8">
        {philosophyLens.length > 0 && (
          <div className="md:w-[35%] bg-primary-container p-10 md:p-12 text-on-primary-container flex flex-col justify-center shrink-0">
            <span className="font-label-caps text-on-primary-container/60 block mb-4 opacity-70 text-[10px]">
              哲学视角
            </span>
            {philosophyLens.map((text, i) => (
              <p
                key={i}
                className={`font-display leading-relaxed ${
                  i === 0 ? "text-2xl md:text-3xl mb-6" : "text-base opacity-80 italic mb-4"
                }`}
              >
                {text}
              </p>
            ))}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="font-display text-3xl text-primary shrink-0">行动练习</h2>
            <div className="editorial-divider flex-1" />
          </div>
          <div className="space-y-4">
            {practices.map((p, i) => (
              <div
                key={i}
                className="bg-tertiary-fixed p-6 md:p-8 flex gap-6 items-start hover:opacity-90 transition-colors"
              >
                <div className="bg-tertiary-container text-tertiary-fixed-dim w-14 h-14 flex items-center justify-center shrink-0">
                  <MaterialIcon
                    name={PRACTICE_ICONS[i % PRACTICE_ICONS.length]}
                    className="text-tertiary-fixed-dim"
                    size={28}
                  />
                </div>
                <p className="text-tertiary-container/90 text-sm leading-relaxed pt-1">
                  {p}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
