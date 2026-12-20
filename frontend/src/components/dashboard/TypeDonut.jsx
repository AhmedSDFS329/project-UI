import { memo } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#00b0c8', '#64748b', '#94a3b8', '#334155']

function TypeDonut({ data, total }) {
  return (
    <div>
      <div className="relative mx-auto h-44 w-44" role="img" aria-label="Workout distribution by type">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={55} outerRadius={80} stroke="none">
              {data.map((d, i) => <Cell key={d.name} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip contentStyle={{ background: '#131c2e', border: '1px solid #334155' }} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold">{total}</span>
          <span className="text-xs text-brandMuted">Workouts</span>
        </div>
      </div>
      <ul className="mt-5 space-y-3 text-sm">
        {data.map((d, i) => (
          <li key={d.name} className="flex items-center justify-between">
            <span className="flex items-center gap-2 capitalize">
              <span className="h-3 w-3 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} />
              {d.name}
            </span>
            <span className="text-brandMuted">{Math.round((d.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default memo(TypeDonut)
