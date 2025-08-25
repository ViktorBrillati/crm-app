import { useState } from "react"
import { api } from "../api"

export default function TicketForm({ onCreated }) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("medium")

  async function submit(e) {
    e.preventDefault()
    await api.post("/tickets", { title, description, priority })
    setTitle("")
    setDescription("")
    setPriority("medium")
    onCreated()
  }

  return (
    <form onSubmit={submit} style={{ display: "flex", gap: 6, marginBottom: 20 }}>
      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button>Add</button>
    </form>
  )
}
