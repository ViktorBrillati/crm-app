import { useState } from "react"
import { api } from "../api"

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isRegister, setIsRegister] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (isRegister) {
      await api.post("/register", { username, password })
    }
    const form = new URLSearchParams()
    form.append("username", username)
    form.append("password", password)
    const { data } = await api.post("/login", form)
    localStorage.setItem("token", data.access_token)
    onLogin({ username })
  }

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 8, width: 200 }}>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button>{isRegister ? "Register" : "Login"}</button>
      <a href="#" onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? "Already have an account? Login" : "No account? Register"}
      </a>
    </form>
  )
}
