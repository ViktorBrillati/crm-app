import { useState } from "react"

export default function SearchFilter({ onChange }) {
  const [status, setStatus] = useState("")
  const [priority, setPriority] = useState("")
  const [q, setQ] = useState("")

  function applyFilters() {
    onChange({ status, priority, q })
  }

  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
      <select value={status} onChange={e => setStatus(e.target.value)}>
        <option value="">All Statuses</option>
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="resolved">Resolved</option>
        <option value="closed">Closed</option>
      </select>
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
      <button onClick={applyFilters}>Filter</button>
    </div>
  )
}
