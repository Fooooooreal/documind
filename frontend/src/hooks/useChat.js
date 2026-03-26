import { useState, useCallback } from 'react'
import { sendMessage } from '../api/client'

let nextId = 1

export default function useChat(documentId) {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const send = useCallback(async (question) => {
    if (!question.trim() || loading) return

    const userMsg = { id: nextId++, role: 'user', content: question.trim() }
    setMessages((prev) => [...prev, userMsg])
    setLoading(true)

    try {
      const response = await sendMessage(documentId, question.trim())
      const assistantMsg = {
        id: nextId++,
        role: 'assistant',
        content: response.answer,
        citations: response.citations || [],
      }
      setMessages((prev) => [...prev, assistantMsg])
    } catch (err) {
      const errorMsg = {
        id: nextId++,
        role: 'assistant',
        content: `Sorry, something went wrong: ${err.message || 'Unknown error'}`,
      }
      setMessages((prev) => [...prev, errorMsg])
    } finally {
      setLoading(false)
    }
  }, [documentId, loading])

  return { messages, loading, send }
}
