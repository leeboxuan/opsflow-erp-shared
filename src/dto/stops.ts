export interface ArriveStopRequest {
  stopId: string;
  timestamp?: string;
}

export interface ArriveStopResponse {
  stopId: string;
  arrivedAt: string;
}

export interface CompleteStopRequest {
  stopId: string;
  timestamp?: string;
}

export interface CompleteStopResponse {
  stopId: string;
  completedAt: string;
}
