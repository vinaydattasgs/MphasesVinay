export interface Repository {
  id: string;
  name: string;
  owner: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  lastUpdated: string;
  isPrivate: boolean;
}

export interface AgentTask {
  id: string;
  repositoryId: string;
  status: 'pending' | 'running' | 'success' | 'failure';
  startTime: string;
  endTime?: string;
  logs: LogEntry[];
  result?: string;
  error?: string;
}

export interface LogEntry {
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'success';
  message: string;
}
