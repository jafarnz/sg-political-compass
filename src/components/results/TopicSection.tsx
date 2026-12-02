import { topicById } from '@/lib/data/topics';
import { mainParties } from '@/lib/data/parties';
import type { TopicBreakdown } from '@/lib/scoring';
import { PartySwatch, partyColor } from '@/components/ui/party';
import { SectionHeader } from './SectionHeader';

export function TopicSection({ rows }: { rows: TopicBreakdown[] }) {
  return (
    <section aria-labelledby="topics" className="scroll-mt-24">
      <SectionHeader id="topics" eyebrow="6 · By topic" title="Your closest party on each issue">
        Many people agree with one party on the economy and another on civil liberties. Here is your agreement with each
        main party, topic by topic.
      </SectionHeader>

      <div className="card mt-8 overflow-hidden">
        <div className="scroll-x">
          <table className="w-full min-w-[40rem] border-collapse text-sm">
            <caption className="sr-only">Agreement with each main party by topic</caption>
            <thead>
              <tr className="border-b border-line text-left text-ink-3">
                <th scope="col" className="px-5 py-3 font-medium">
                  Topic
                </th>
                <th scope="col" className="px-3 py-3 font-medium">
                  Closest
                </th>
                {mainParties.map((p) => (
                  <th key={p.id} scope="col" className="px-3 py-3 text-right font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <PartySwatch id={p.id} />
                      {p.short}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const t = topicById[row.topicId];
                return (
                  <tr key={row.topicId} className="border-b border-line last:border-0">
                    <th scope="row" className="px-5 py-3.5 text-left font-medium text-ink">
                      {t.label}
                      <span className="block text-[0.75rem] font-normal text-ink-3">
                        {row.answered} of {row.total} answered
                      </span>
                    </th>
                    <td className="px-3 py-3.5">
                      {row.closest ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                          <PartySwatch id={row.closest.id} />
                          {row.closest.short}
                        </span>
                      ) : (
                        <span className="text-ink-3">—</span>
                      )}
                    </td>
                    {mainParties.map((p) => {
                      const cell = row.byParty.find((b) => b.party.id === p.id);
                      if (!cell || row.answered === 0) {
                        return (
                          <td key={p.id} className="px-3 py-3.5 text-right text-ink-3">
                            —
                          </td>
                        );
                      }
                      const best = row.closest?.id === p.id;
                      return (
                        <td key={p.id} className="px-3 py-3.5">
                          <div className="ml-auto flex w-24 items-center gap-2">
                            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-3" aria-hidden>
                              <div className="h-full rounded-full" style={{ width: `${cell.pct}%`, background: partyColor(p.id) }} />
                            </div>
                            <span className={`tabular w-9 text-right ${best ? 'font-semibold text-ink' : 'text-ink-2'}`}>
                              {cell.pct}%
                            </span>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
