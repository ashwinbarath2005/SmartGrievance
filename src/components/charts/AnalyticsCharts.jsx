import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'

const COLORS = ['#2745e8', '#0f8a7d', '#c9822a', '#c23a4d', '#608bfa', '#8b5cf6', '#0ea5e9', '#84cc16', '#f97316', '#ec4899', '#14b8a6', '#f59e0b', '#6366f1']

const tooltipStyle = {
  borderRadius: 10,
  border: '1px solid #e8eaef',
  fontSize: 12,
  boxShadow: '0 4px 12px -4px rgba(15,23,42,0.15)',
}

export function ChartCard({ title, subtitle, children, height = 280 }) {
  return (
    <div className="card p-4 sm:p-5">
      <p className="font-display text-sm font-semibold text-ink-800 dark:text-ink-100">{title}</p>
      {subtitle && <p className="text-xs text-ink-400">{subtitle}</p>}
      <div style={{ width: '100%', height }} className="mt-3">
        <ResponsiveContainer>{children}</ResponsiveContainer>
      </div>
    </div>
  )
}

export function SimpleBarChart({ data, dataKey = 'value', nameKey = 'name', color = '#2745e8' }) {
  return (
    <BarChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e8eaef" vertical={false} />
      <XAxis dataKey={nameKey} tick={{ fontSize: 11 }} interval={0} angle={-20} textAnchor="end" height={50} />
      <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
      <Tooltip contentStyle={tooltipStyle} />
      <Bar dataKey={dataKey} fill={color} radius={[6, 6, 0, 0]} />
    </BarChart>
  )
}

export function MultiBarChart({ data, bars, nameKey = 'name' }) {
  return (
    <BarChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e8eaef" vertical={false} />
      <XAxis dataKey={nameKey} tick={{ fontSize: 11 }} />
      <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
      <Tooltip contentStyle={tooltipStyle} />
      <Legend wrapperStyle={{ fontSize: 12 }} />
      {bars.map((b, i) => (
        <Bar key={b.key} dataKey={b.key} name={b.label} fill={b.color || COLORS[i % COLORS.length]} radius={[6, 6, 0, 0]} />
      ))}
    </BarChart>
  )
}

export function TrendLineChart({ data, dataKey = 'value', nameKey = 'name', color = '#2745e8' }) {
  return (
    <LineChart data={data} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#e8eaef" vertical={false} />
      <XAxis dataKey={nameKey} tick={{ fontSize: 11 }} />
      <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
      <Tooltip contentStyle={tooltipStyle} />
      <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
    </LineChart>
  )
}

export function SimplePieChart({ data, dataKey = 'value', nameKey = 'name' }) {
  return (
    <PieChart>
      <Pie data={data} dataKey={dataKey} nameKey={nameKey} innerRadius={55} outerRadius={90} paddingAngle={2}>
        {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
      </Pie>
      <Tooltip contentStyle={tooltipStyle} />
      <Legend wrapperStyle={{ fontSize: 12 }} />
    </PieChart>
  )
}

export { COLORS }
