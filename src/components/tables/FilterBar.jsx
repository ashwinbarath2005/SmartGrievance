import SearchInput from '../forms/SearchInput.jsx'
import { STATUSES, PRIORITIES } from '../../utils/complaintUtils.js'

export default function FilterBar({ search, onSearch, status, onStatus, priority, onPriority, category, onCategory, categories = [], extra }) {
  return (
    <div className="card flex flex-col gap-3 p-4 sm:flex-row sm:flex-wrap sm:items-center">
      <SearchInput value={search} onChange={onSearch} placeholder="Search by ID, title, student…" className="sm:w-64" />
      <select value={status} onChange={(e) => onStatus(e.target.value)} className="input sm:w-40" aria-label="Filter by status">
        <option value="">All statuses</option>
        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>
      <select value={priority} onChange={(e) => onPriority(e.target.value)} className="input sm:w-36" aria-label="Filter by priority">
        <option value="">All priorities</option>
        {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
      </select>
      {onCategory && (
        <select value={category} onChange={(e) => onCategory(e.target.value)} className="input sm:w-44" aria-label="Filter by category">
          <option value="">All categories</option>
          {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
        </select>
      )}
      {extra}
    </div>
  )
}
