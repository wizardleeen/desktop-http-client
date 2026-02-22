import React, { useState } from 'react'
import Sidebar from './components/Sidebar'
import RequestPanel from './components/RequestPanel'
import ResponsePanel from './components/ResponsePanel'
import { Request, Response } from './types'

function App() {
  const [requests, setRequests] = useState<Request[]>([
    {
      id: '1',
      name: 'GET Example',
      method: 'GET',
      url: 'https://jsonplaceholder.typicode.com/posts/1',
      headers: [{ key: 'Content-Type', value: 'application/json', enabled: true }],
      body: '',
      params: []
    }
  ])
  
  const [activeRequestId, setActiveRequestId] = useState<string>('1')
  const [response, setResponse] = useState<Response | null>(null)
  const [loading, setLoading] = useState(false)

  const activeRequest = requests.find(req => req.id === activeRequestId)

  const updateRequest = (updatedRequest: Request) => {
    setRequests(prev => prev.map(req => 
      req.id === updatedRequest.id ? updatedRequest : req
    ))
  }

  const addRequest = () => {
    const newRequest: Request = {
      id: Date.now().toString(),
      name: 'New Request',
      method: 'GET',
      url: '',
      headers: [],
      body: '',
      params: []
    }
    setRequests(prev => [...prev, newRequest])
    setActiveRequestId(newRequest.id)
  }

  const deleteRequest = (id: string) => {
    setRequests(prev => prev.filter(req => req.id !== id))
    if (activeRequestId === id) {
      const remaining = requests.filter(req => req.id !== id)
      setActiveRequestId(remaining.length > 0 ? remaining[0].id : '')
    }
  }

  const duplicateRequest = (id: string) => {
    const original = requests.find(req => req.id === id)
    if (original) {
      const duplicate: Request = {
        ...original,
        id: Date.now().toString(),
        name: original.name + ' Copy'
      }
      setRequests(prev => [...prev, duplicate])
      setActiveRequestId(duplicate.id)
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        requests={requests}
        activeRequestId={activeRequestId}
        onSelectRequest={setActiveRequestId}
        onAddRequest={addRequest}
        onDeleteRequest={deleteRequest}
        onDuplicateRequest={duplicateRequest}
      />
      
      <div className="flex-1 flex flex-col">
        <div className="flex flex-1">
          <div className="flex-1 border-r border-gray-200">
            {activeRequest && (
              <RequestPanel 
                request={activeRequest}
                onUpdateRequest={updateRequest}
                onSendRequest={setResponse}
                loading={loading}
                setLoading={setLoading}
              />
            )}
          </div>
          
          <div className="flex-1">
            <ResponsePanel 
              response={response}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App