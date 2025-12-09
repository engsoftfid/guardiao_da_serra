export enum AlertSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum CameraStatus {
  ONLINE = 'ONLINE',
  OFFLINE = 'OFFLINE',
  MAINTENANCE = 'MAINTENANCE'
}

export interface ProductionAlert {
  id: string;
  timestamp: string;
  severity: AlertSeverity;
  camera: string;
  description: string;
  isResolved: boolean;
}

export interface CameraFeed {
  id: string;
  name: string;
  location: string;
  status: CameraStatus;
  thumbnailUrl: string; // Using picsum for simulation
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}
