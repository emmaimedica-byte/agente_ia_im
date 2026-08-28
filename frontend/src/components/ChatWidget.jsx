import { useState } from 'react'
import logoIA from '../assets/IM.png'

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const message = input.trim()
    setInput('')
    setMessages(prev => [...prev, { type: 'user', text: message }])
    setLoading(true)

    try {
      const res = await fetch('http://127.0.0.1:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      })

      if (!res.ok) throw new Error()
      const data = await res.json()

      setMessages(prev => [...prev, { type: 'ai', text: data.response }])
    } catch {
      setMessages(prev => [
        ...prev,
        { type: 'ai', text: 'No pude conectarme con el servidor.' }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-info">
              <img src={logoIA} alt="Agente IA IM" />
              <div>
                <strong>Agente IA IM</strong>
                <span>● En línea</span>
              </div>
            </div>
            <button className="chat-close" onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message message-${msg.type}`}>
                {msg.text}
              </div>
            ))}
            {loading && <div className="message message-ai">Pensando...</div>}
          </div>

          <div className="chat-input">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder={loading ? 'Espera la respuesta...' : 'Escribe un mensaje...'}
              disabled={loading}
            />
            <button onClick={sendMessage} disabled={loading}>➤</button>
          </div>
        </div>
      )}

      <button className="chat-widget" onClick={() => setIsOpen(!isOpen)}>
        <img src={logoIA} alt="Agente IA IM" />
      </button>
    </>
  )
}

export default ChatWidget