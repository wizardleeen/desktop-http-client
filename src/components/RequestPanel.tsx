import React, { useState } from 'react'
import { Send, Plus, X } from 'lucide-react'
import Editor from '@monaco-editor/react'
import { Request, Response, KeyValue } from '../types'
import axios from 'axios'

interface RequestPanelProps {
  request: Request
  onUpdateRequest: (request: Request) => void
  onSendRequest: (response: Response | null) => void
  loading: boolean
  setLoading: (loading: boolean) => void
}

const RequestPanel: React.FC<RequestPanelProps> = ({
  request,
  onUpdateRequest,
  onSendRequest,
  loading,
  setLoading
}) => {
  const [activeTab, setActiveTab] = useState<'params' | 'headers' | 'body'>('params')

  const handleSendRequest = async () => {
    setLoading(true)
    const startTime = Date.now()
    
    try {
      // Build URL with params
      let url = request.url
      const enabledParams = request.params.filter(p => p.enabled && p.key)
      if (enabledParams.length > 0) {
        const params = new URLSearchParams()
        enabledParams.forEach(p => params.append(p.key, p.value))
        url += (url.includes('?') ? '&' : '?') + params.toString()
      }

      // Build headers
      const headers: Record<string, string> = {}
      request.headers.filter(h => h.enabled && h.key).forEach(h => {
        headers[h.key] = h.value
      })

      // Prepare request config
      const config: any = {
        method: request.method.toLowerCase(),
        url,
        headers,
        timeout: 30000
      }

      // Add body for non-GET requests
      if (request.method !== 'GET' && request.body) {
        try {
          config.data = JSON.parse(request.body)
        } catch {
          config.data = request.body
        }
      }

      const response = await axios(config)
      const endTime = Date.now()
      
      const responseData: Response = {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers as Record<string, string>,
        data: response.data,
        time: endTime - startTime,
        size: JSON.stringify(response.data).length + ' B'
      }
      
      onSendRequest(responseData)
    } catch (error: any) {
      const endTime = Date.now()
      
      if (error.response) {
        // Server responded with error status
        const errorResponse: Response = {
          status: error.response.status,
          statusText: error.response.statusText,
          headers: error.response.headers || {},
          data: error.response.data || error.message,
          time: endTime - startTime,
          size: JSON.stringify(error.response.data || error.message).length + ' B'
        }
        onSendRequest(errorResponse)
      } else {
        // Network error or timeout
        const errorResponse: Response = {
          status: 0,
          statusText: error.code || 'Network Error',
          headers: {},
          data: error.message,
          time: endTime - startTime,
          size: error.message.length + ' B'
        }
        onSendRequest(errorResponse)
      }
    } finally {
      setLoading(false)
    }
  }

  const updateKeyValue = (
    items: KeyValue[],
    index: number,
    field: keyof KeyValue,
    value: string | boolean
  ) => {
    const updated = [...items]
    updated[index] = { ...updated[index], [field]: value }
    return updated
  }

  const addKeyValue = (items: KeyValue[]) => {
    return [...items, { key: '', value: '', enabled: true }]
  }

  const removeKeyValue = (items: KeyValue[], index: number) => {
    return items.filter((_, i) => i !== index)
  }

  const renderKeyValueEditor = (items: KeyValue[], onChange: (items: KeyValue[]) => void) => {
    return (
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={item.enabled}
              onChange={(e) => onChange(updateKeyValue(items, index, 'enabled', e.target.checked))}
              className="w-4 h-4"
            />
            <input
              type="text"
              placeholder="Key"
              value={item.key}
              onChange={(e) => onChange(updateKeyValue(items, index, 'key', e.target.value))}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Value"
              value={item.value}
              onChange={(e) => onChange(updateKeyValue(items, index, 'value', e.target.value))}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => onChange(removeKeyValue(items, index))}
              className="p-2 text-red-500 hover:bg-red-50 rounded-md"
            >
              <X size={16} />
            </button>
          </div>
        ))}
        <button
          onClick={() => onChange(addKeyValue(items))}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
        >
          <Plus size={16} />
          <span>Add</span>
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <input
          type="text"
          placeholder="Request name"
          value={request.name}
          onChange={(e) => onUpdateRequest({ ...request, name: e.target.value })}
          className="text-lg font-medium border-none outline-none bg-transparent mb-3 w-full"
        />
        
        <div className="flex space-x-2">
          <select
            value={request.method}
            onChange={(e) => onUpdateRequest({ ...request, method: e.target.value as Request['method'] })}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
            <option value="PATCH">PATCH</option>
            <option value="HEAD">HEAD</option>
            <option value="OPTIONS">OPTIONS</option>
          </select>
          
          <input
            type="text"
            placeholder="Enter request URL"
            value={request.url}
            onChange={(e) => onUpdateRequest({ ...request, url: e.target.value })}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          
          <button
            onClick={handleSendRequest}
            disabled={loading || !request.url}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center space-x-2 transition-colors"
          >
            {loading ? (
              <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <Send size={16} />
            )}
            <span>Send</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {(['params', 'headers', 'body'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors capitalize ${
              activeTab === tab
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
            {tab === 'params' && request.params.filter(p => p.enabled && p.key).length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-xs bg-blue-100 text-blue-600 rounded-full">
                {request.params.filter(p => p.enabled && p.key).length}
              </span>
            )}
            {tab === 'headers' && request.headers.filter(h => h.enabled && h.key).length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-xs bg-blue-100 text-blue-600 rounded-full">
                {request.headers.filter(h => h.enabled && h.key).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {activeTab === 'params' && (
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Query Parameters</h3>
            {renderKeyValueEditor(request.params, (params) => onUpdateRequest({ ...request, params }))}
          </div>
        )}
        
        {activeTab === 'headers' && (
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Headers</h3>
            {renderKeyValueEditor(request.headers, (headers) => onUpdateRequest({ ...request, headers }))}
          </div>
        )}
        
        {activeTab === 'body' && (
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Request Body</h3>
            <div className="border border-gray-300 rounded-md overflow-hidden">
              <Editor
                height="300px"
                language="json"
                theme="vs-light"
                value={request.body}
                onChange={(value) => onUpdateRequest({ ...request, body: value || '' })}
                options={{
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  fontSize: 14,
                  wordWrap: 'on'
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default RequestPanel