import React from "react";

interface FrequentMistakesProps {
  mistakes: Record<string, number>;
}

export const FrequentMistakes: React.FC<FrequentMistakesProps> = ({ mistakes }) => {
  // Sort mistakes by error count descending
  const sortedMistakes = Object.entries(mistakes)
    .filter(([_, count]) => count > 0)
    .sort((a, b) => b[1] - a[1]);

  if (sortedMistakes.length === 0) {
    return (
      <section className="mx-auto max-w-4xl px-6 py-4">
        <div className="rounded-2xl border border-brand-border bg-brand-card p-6 shadow-md text-center text-neutral-500 text-sm">
          No frequent mistakes recorded. Perfect accuracy!
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-4">
      <div className="rounded-2xl border border-brand-border bg-brand-card p-6 shadow-md">
        <h4 className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
          Frequent Mistakes
        </h4>
        
        {/* Mistakes List */}
        <div className="mt-4 flex flex-wrap gap-3">
          {sortedMistakes.map(([char, count]) => (
            <div
              key={char}
              className="flex items-center gap-2 rounded-lg border border-brand-border bg-[#0a0b0d] px-3.5 py-1.5 text-xs font-semibold"
            >
              {/* Target character key */}
              <span className="text-white font-mono text-sm">{char}</span>
              {/* Error count */}
              <span className="text-neutral-500 uppercase tracking-wide">
                {count} {count === 1 ? "error" : "errors"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
