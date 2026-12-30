'use client';
import { useJourney } from './journey-provider';
import { activity } from '@/lib/domain';
export function Heatmap() {
  const { state, now } = useJourney();
  const { days } = activity(state.sessions, state.settings.timezone, now);
  const weeks = Array.from({ length: 52 }, (_, i) => days.slice(i * 7, i * 7 + 7));
  return (
    <div
      className="heatmap-scroll"
      role="region"
      tabIndex={0}
      aria-label={`Study activity for the last 364 days: ${days.filter((d) => d.minutes > 0).length} active days. Use arrow keys to scroll; active dates are listed inside.`}
    >
      <div className="heatmap-months">
        {weeks.map((week, i) => (
          <span key={i}>
            {i === 0 || week[0].date.slice(0, 7) !== weeks[i - 1][0].date.slice(0, 7)
              ? new Date(`${week[0].date}T12:00:00Z`).toLocaleDateString('en', {
                  month: 'short',
                  timeZone: 'UTC',
                })
              : ''}
          </span>
        ))}
      </div>
      <div className="heatmap-grid">
        {weeks.map((week, i) => (
          <div className="heatmap-week" key={i}>
            {week.map((day) => (
              <div
                key={day.date}
                className={`heatmap-cell heat-${day.minutes === 0 ? 0 : day.minutes < 60 ? 1 : day.minutes < 120 ? 2 : 3}`}
                title={`${day.date}: ${day.minutes} minutes`}
              />
            ))}
          </div>
        ))}
      </div>
      <ul className="sr-only">
        {days
          .filter((d) => d.minutes)
          .map((d) => (
            <li key={d.date}>
              {d.date}: {d.minutes} minutes
            </li>
          ))}
      </ul>
    </div>
  );
}
