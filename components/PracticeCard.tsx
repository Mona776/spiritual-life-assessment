import { MaterialIcon } from "./MaterialIcon";

const PRACTICE_ICONS = ["self_care", "edit_note", "park", "spa", "favorite"];

type PracticeCardProps = {
  practices: string[];
};

export function PracticeCard({ practices }: PracticeCardProps) {
  return (
    <section className="mb-12">
      <div className="flex flex-col md:flex-row gap-8">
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
