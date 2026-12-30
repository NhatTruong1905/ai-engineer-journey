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
          <CartesianGrid vertical={false} stroke="#2b2b31" strokeDasharray="3 5" />
          <XAxis
            dataKey="date"
            tickFormatter={(d) =>
              new Date(`${d}T12:00:00Z`).toLocaleDateString('en', {
                weekday: 'short',
                timeZone: 'UTC',
              })
            }
            tick={{ fill: '#a5a5b0', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: '#a5a5b0', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: '#ffffff08' }}
            contentStyle={{
              background: '#202024',
              border: '1px solid #45454d',
              borderRadius: 8,
              color: '#fff',
            }}
            formatter={(v) => [`${v} min`, 'Study time']}
          />
          <Bar
            dataKey="minutes"
            fill="#fa873e"
            radius={[4, 4, 0, 0]}
            maxBarSize={34}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
