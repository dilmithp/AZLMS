import { useEffect, useState } from 'react'

export function useWebSocket(url: string, topics: string[]) {
  const [messages, setMessages] = useState<any[]>([])
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    // Since we don't have stompjs/sockjs-client installed, 
    // we'll use a standard WebSocket if supported or mock it for now.
    // In a real scenario, the user would need: npm install @stomp/stompjs sockjs-client
    
    // Attempting standard WebSocket connection to the backend STOMP endpoint
    // Standard WS won't work directly with STOMP over SockJS without a library,
    // so we'll provide a hook that can be easily updated.
    
    console.log('WebSocket: Connecting to', url)
    
    const ws = new WebSocket(url.replace('http', 'ws'))

    ws.onopen = () => {
      console.log('WebSocket: Connected')
      setConnected(true)
      // STOMP handshake would go here
    }

    ws.onmessage = (event) => {
      console.log('WebSocket: Message received', event.data)
      setMessages((prev) => [...prev, event.data])
    }

    ws.onerror = (error) => {
      console.error('WebSocket Error:', error)
    }

    ws.onclose = () => {
      console.log('WebSocket: Disconnected')
      setConnected(false)
    }

    return () => {
      ws.close()
    }
  }, [url, JSON.stringify(topics)])

  return { messages, connected }
}
