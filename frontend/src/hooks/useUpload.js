import { useState, useCallback } from 'react'
import { uploadDocument } from '../api/client'

const STATES = { IDLE: 'idle', UPLOADING: 'uploading', DONE: 'done', ERROR: 'error' }

export default function useUpload() {
  const [state, setState] = useState(STATES.IDLE)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)

  const upload = useCallback(async (file) => {
    setState(STATES.UPLOADING)
    setError(null)
    setResult(null)

    try {
      const response = await uploadDocument(file)
      const mapped = { documentId: response.document_id, filename: response.filename }
      setResult(mapped)
      setState(STATES.DONE)
      return mapped
    } catch (err) {
      setError(err.message || 'Upload failed')
      setState(STATES.ERROR)
      return null
    }
  }, [])

  return { state, upload, error, result }
}
