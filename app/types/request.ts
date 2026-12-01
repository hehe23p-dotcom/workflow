import type { RequestStatus, Priority, RequestComment, TimelineEvent } from '#shared/types/api'
export type { RequestStatus, Priority, RequestComment, TimelineEvent } from '#shared/types/api'
export interface SupportRequest {
  id: number; title: string; client: string; assignee: string; status: RequestStatus; priority: Priority;
  description: string; category: string; createdAt: string; comments: RequestComment[]; timeline: TimelineEvent[]; assigneeId: string
}
export interface RequestFilters { search: string; status: string; priority: string; assignment: string; sort: string }
