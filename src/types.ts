export interface KeyValue {
  key: string
  value: string
  enabled: boolean
}

export interface Request {
  id: string
  name: string
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS'
  url: string
  headers: KeyValue[]
  params: KeyValue[]
  body: string
}

export interface Response {
  status: number
  statusText: string
  headers: Record<string, string>
  data: any
  time: number
  size: string
}

export interface Collection {
  id: string
  name: string
  requests: Request[]
}