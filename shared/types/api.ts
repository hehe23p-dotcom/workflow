export const requestStatuses = ['new', 'assigned', 'in-progress', 'waiting', 'resolved', 'closed'] as const
export const requestPriorities = ['critical', 'high', 'normal', 'low'] as const
export type RequestStatus = typeof requestStatuses[number]
export type Priority = typeof requestPriorities[number]

export interface ApiReference { id: string; name: string }
export interface RequestComment { id: string; author: string; text: string; time: string }
export interface TimelineEvent { id: string; text: string; time: string }

export interface ApiRequest {
  id: number
  title?: string
  status: RequestStatus
  priority: Priority
  customerId?: string
  assigneeId?: string
  categoryId?: string
  description?: string
  createdAt: string
  comments?: RequestComment[]
  timeline?: TimelineEvent[]
}

export interface ApiRequestPage {
  items: ApiRequest[]
  page: number
  pageSize: number
  total: number
  totalPages: number
  stats: Record<RequestStatus, number>
}

export interface CreateRequestInput { title: string; description: string; customerId: string; priority: Priority; author: string }
export interface UpdateRequestInput { assigneeId: string; priority: Priority }
export interface AddCommentInput { text: string; author: string }
