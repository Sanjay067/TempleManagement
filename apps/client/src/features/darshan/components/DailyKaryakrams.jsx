import React from "react";
import MaterialIcon from "@/components/ui/MaterialIcon";

/**
 * DailyKaryakrams — Daily pooja rituals timetable with highlighting of the next upcoming pooja.
 *
 * @param {object} props
 * @param {Array<object>} props.karyakrams
 */
export default function DailyKaryakrams({ karyakrams = [] }) {
  if (!karyakrams || karyakrams.length === 0) return null;

  return (
    <section aria-labelledby="karyakram-heading" className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h2
            id="karyakram-heading"
            className="font-headline text-headline-sm-mobile text-secondary flex items-center gap-1.5"
          >
            <MaterialIcon name="schedule" className="text-primary text-xl" />
            <span>Nithya Karyakrams (Daily Poojas)</span>
          </h2>
          <p className="text-xs text-on-surface-muted">
            Timetable of today's sanctum offerings
          </p>
        </div>
      </div>

      <div className="bg-surface-card rounded-2xl border border-border divide-y divide-border shadow-sm overflow-hidden">
        {karyakrams.map((item) => {
          const isNext = Boolean(item.isNext);

          return (
            <div
              key={item.id}
              className={`p-3.5 flex items-center justify-between transition-colors ${
                isNext
                  ? "bg-primary/5 hover:bg-primary/10 border-l-4 border-primary"
                  : "hover:bg-surface-muted/30"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Time Circle */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                    isNext
                      ? "bg-primary text-white"
                      : "bg-surface-muted text-on-surface-muted"
                  }`}
                >
                  {item.time}
                </div>

                {/* Details */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="font-label text-label-md font-semibold text-secondary text-sm truncate">
                      {item.title}
                    </h3>
                    {isNext && (
                      <span className="text-[9px] uppercase font-bold text-white bg-primary px-1.5 py-0.5 rounded shrink-0">
                        NEXT POOJA
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-on-surface-muted truncate">
                    {item.details}
                  </p>
                </div>
              </div>

              {/* Tag / Period Badge */}
              <span
                className={`text-[10px] font-label px-2 py-0.5 rounded-full shrink-0 ml-2 ${
                  isNext
                    ? "bg-primary/15 text-primary font-semibold"
                    : item.tagVariant === "primary"
                    ? "bg-primary/10 text-primary font-medium"
                    : "bg-surface-muted text-on-surface-muted"
                }`}
              >
                {item.tag}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
