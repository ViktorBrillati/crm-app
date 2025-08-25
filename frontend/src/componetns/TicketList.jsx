import { useEffect, useState } from "react"
import { api } from "../api"
import Comments from "./Comments"

export default function TicketList({ refreshKey, filters }) {
  const [tickets, setTickets] = useState([])

  async function load() {
    const { data } = await api.get("/tickets", { params: filters })
    setTickets(data)
  }

  useEffect(() => { load() }, [refreshKey, filters])

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tickets.map(t => (
        <li key={t.id} style={{ border: "1px solid #ddd", marginBottom: 10, padding: 10 }}>
          <h4>{t.title} <small>({t.priority}, {t.status})</small></h4>
          <p>{t.description}</p>
          <Comments ticketId={t.id} />
        </li>
      ))}
    </ul>
  )
}
