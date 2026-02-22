import React from 'react'
import { Plus, MoreHorizontal, Copy, Trash2, Send } from 'lucide-react'
import { Request } from '../types'

interface SidebarProps {
  requests: Request[]
  activeRequestId: string
  onSelectRequest: (id: string) => void
  onAddRequest: () => void
  onDeleteRequest: (id: string) => void
  onDuplicateRequest: (id: string) => void
}

const Sidebar: React.FC<SidebarProps> = ({
  requests,
  activeRequestId,
  onSelectRequest,
  onAddRequest,
  onDeleteRequest,
  onDuplicateRequest
}) => {
  const [showMenu, setShowMenu] = React.useState<string | null>(null)

  const getMethodColor = (method: string) => {
    const colors = {
      GET: 'text-green-600 bg-green-50',
      POST: 'text-blue-600 bg-blue-50',
      PUT: 'text-orange-600 bg-orange-50',
      DELETE: 'text-red-600 bg-red-50',
      PATCH: 'text-purple-600 bg-purple-50',
      HEAD: 'text-gray-600 bg-gray-50',
      OPTIONS: 'text-yellow-600 bg-yellow-50'
    }
    return colors[method as keyof typeof colors] || 'text-gray-600 bg-gray-50'
  }

  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">HTTP Client</h2>
          <button
            onClick={onAddRequest}
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
            title="New Request"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      {/* Requests List */}
      <div className="flex-1 overflow-y-auto">
        {requests.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            <Send size={48} className="mx-auto mb-2 text-gray-300" />
            <p>No requests yet</p>
            <button
              onClick={onAddRequest}
              className="mt-2 text-blue-600 hover:text-blue-700"
            >
              Create your first request
            </button>
          </div>
        ) : (
          <div className="p-2">
            {requests.map((request) => (
              <div
                key={request.id}
                className={`group relative p-3 mb-1 rounded-lg cursor-pointer transition-colors ${
                  activeRequestId === request.id
                    ? 'bg-blue-50 border-l-4 border-blue-500'
                    : 'hover:bg-gray-50'
                }`}
                onClick={() => onSelectRequest(request.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded ${getMethodColor(
                          request.method
                        )}`}
                      >
                        {request.method}
                      </span>
                      <span className="text-sm font-medium text-gray-800 truncate">
                        {request.name}
                      </span>
                    </div>
                    {request.url && (
                      <p className="text-xs text-gray-500 truncate mt-1">
                        {request.url}
                      </p>
                    )}
                  </div>
                  
                  <div className="relative">
                    <button
                      className="p-1 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation()
                        setShowMenu(showMenu === request.id ? null : request.id)
                      }}
                    >
                      <MoreHorizontal size={16} />
                    </button>
                    
                    {showMenu === request.id && (
                      <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                        <button
                          className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                          onClick={(e) => {
                            e.stopPropagation()
                            onDuplicateRequest(request.id)
                            setShowMenu(null)
                          }}
                        >
                          <Copy size={14} />
                          <span>Duplicate</span>
                        </button>
                        <button
                          className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                          onClick={(e) => {
                            e.stopPropagation()
                            onDeleteRequest(request.id)
                            setShowMenu(null)
                          }}
                        >
                          <Trash2 size={14} />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Click outside to close menu */}
      {showMenu && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setShowMenu(null)}
        />
      )}
    </div>
  )
}

export default Sidebar