'use client';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
export default function MinutesChart({ days }: { days: { date: string; minutes: number }[] }) {
  return (
    <div
      className="minutes-chart"
      role="img"
      aria-label={`Study minutes: ${days.map((d) => `${d.date}: ${d.minutes}`).join(', ')}`}
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart data={days} margin={{ left: -25, right: 5, top: 10, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 5" />
          <XAxis
            dataKey="date"
            tickFormatter={(d) =>
              new Date(`${d}T12:00:00Z`).toLocaleDateString('en', {
                weekday: 'short',
                timeZone: 'UTC',
              })
            }
            tick={{ fill: 'var(--muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: 'var(--muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'var(--hover)' }}
            contentStyle={{
              background: 'var(--panel)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              color: 'var(--text)',
            }}
            formatter={(v) => [`${v} min`, 'Study time']}
          />
          <Bar
            dataKey="minutes"
            fill="var(--accent)"
            radius={[4, 4, 0, 0]}
            maxBarSize={34}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
