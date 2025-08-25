import { useState } from "react"
import Login from "./components/Login"
import TicketForm from "./components/TicketForm"
import TicketList from "./components/TicketList"
import SearchFilter from "./components/SearchFilter"

export default function App() {
  const [user, setUser] = useState(localStorage.getItem("token") ? {} : null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [filters, setFilters] = useState({})

  if (!user) {
    return <Login onLogin={(u) => { setUser(u); setRefreshKey(r => r+1) }} />
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>CRM Tickets</h2>
      <TicketForm onCreated={() => setRefreshKey(k => k + 1)} />
      <SearchFilter onChange={setFilters} />
      <TicketList refreshKey={refreshKey} filters={filters} />
    </div>
  )
}
