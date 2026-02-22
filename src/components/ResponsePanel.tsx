import React, { useState } from 'react'
import Editor from '@monaco-editor/react'
import { Clock, Database, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { Response } from '../types'

interface ResponsePanelProps {
  response: Response | null
  loading: boolean
}

const ResponsePanel: React.FC<ResponsePanelProps> = ({ response, loading }) => {
  const [activeTab, setActiveTab] = useState<'body' | 'headers'>('body')

  const getStatusColor = (status: number) => {
    if (status === 0) return 'text-red-600 bg-red-50'
    if (status < 300) return 'text-green-600 bg-green-50'
    if (status < 400) return 'text-blue-600 bg-blue-50'
    if (status < 500) return 'text-yellow-600 bg-yellow-50'
    return 'text-red-600 bg-red-50'
  }

  const getStatusIcon = (status: number) => {
    if (status === 0) return <XCircle size={16} />
    if (status < 300) return <CheckCircle size={16} />
    if (status < 400) return <AlertCircle size={16} />
    return <XCircle size={16} />
  }

  const formatJson = (data: any) => {
    try {
      return JSON.stringify(data, null, 2)
    } catch {
      return String(data)
    }
  }

  const formatSize = (size: string | number) => {
    if (typeof size === 'string') return size
    
    const bytes = size
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Response</h2>
        
        {loading && (
          <div className="flex items-center space-x-2 text-blue-600">
            <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full" />
            <span className="text-sm">Sending request...</span>
          </div>
        )}
        
        {response && (
          <div className="space-y-3">
            {/* Status */}
            <div className="flex items-center space-x-2">
              <span className={`flex items-center space-x-1 px-2 py-1 text-sm font-medium rounded ${getStatusColor(response.status)}`}>
                {getStatusIcon(response.status)}
                <span>{response.status === 0 ? 'Error' : `${response.status} ${response.statusText}`}</span>
              </span>
            </div>
            
            {/* Metrics */}
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Clock size={14} />
                <span>{response.time}ms</span>
              </div>
              <div className="flex items-center space-x-1">
                <Database size={14} />
                <span>{formatSize(response.size)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {response && (
        <>
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('body')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'body'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Body
            </button>
            <button
              onClick={() => setActiveTab('headers')}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'headers'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Headers
              {Object.keys(response.headers).length > 0 && (
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-blue-100 text-blue-600 rounded-full">
                  {Object.keys(response.headers).length}
                </span>
              )}
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-hidden">
            {activeTab === 'body' && (
              <div className="h-full">
                <Editor
                  height="100%"
                  language="json"
                  theme="vs-light"
                  value={formatJson(response.data)}
                  options={{
                    readOnly: true,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    fontSize: 14,
                    wordWrap: 'on'
                  }}
                />
              </div>
            )}
            
            {activeTab === 'headers' && (
              <div className="p-4 space-y-2 overflow-y-auto">
                {Object.keys(response.headers).length === 0 ? (
                  <p className="text-gray-500 text-sm">No headers</p>
                ) : (
                  Object.entries(response.headers).map(([key, value]) => (
                    <div key={key} className="flex space-x-4 py-2 border-b border-gray-100 last:border-0">
                      <div className="font-medium text-gray-700 w-1/3">{key}:</div>
                      <div className="text-gray-600 flex-1 break-all">{String(value)}</div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </>
      )}
      
      {!response && !loading && (
        <div className="flex-1 flex items-center justify-center text-gray-500">
          <div className="text-center">
            <Database size={48} className="mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium mb-2">No response yet</p>
            <p className="text-sm">Send a request to see the response here</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default ResponsePanel