import { useEffect, useState } from "react"
import { api } from "../api"

export default function Comments({ ticketId }) {
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState("")

  async function load() {
    const { data } = await api.get(`/tickets/${ticketId}/comments`)
    setComments(data)
  }

  async function submit(e) {
    e.preventDefault()
    await api.post(`/tickets/${ticketId}/comments`, { content: newComment })
    setNewComment("")
    load()
  }

  useEffect(() => { load() }, [ticketId])

  return (
    <div style={{ marginTop: 8 }}>
      <form onSubmit={submit} style={{ display: "flex", gap: 6 }}>
        <input value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="Add a comment" required />
        <button>Add</button>
      </form>
      <ul style={{ paddingLeft: 0, listStyle: "none", marginTop: 8 }}>
        {comments.map(c => (
          <li key={c.id} style={{ fontSize: 14, marginBottom: 4 }}>
            {c.content} <span style={{ color: "#888" }}>• {new Date(c.created_at).toLocaleString()}</span>
          </li>
        ))}</ul>
    </div>)
}