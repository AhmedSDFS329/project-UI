import { memo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

function WeeklyBarChart({ data }) {
  const max = Math.max(...data.map((d) => d.minutes))
  return (
    <div className="h-56" role="img" aria-label="Weekly workout minutes by day">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="day" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} width={30} />
          <Tooltip
            cursor={{ fill: 'transparent' }}
            contentStyle={{ background: '#131c2e', border: '1px solid #334155' }}
            formatter={(v) => [v + ' min', 'Duration']}
          />
          <Bar dataKey="minutes" radius={[6, 6, 0, 0]}>
            {data.map((d) => (
              <Cell key={d.day + d.minutes} fill={d.minutes === max && max > 0 ? '#00b0c8' : '#64748b'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
export default memo(WeeklyBarChart)
