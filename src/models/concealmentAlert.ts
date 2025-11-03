export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}

export interface IConcealmentAlert {
  id: string;
  timestamp: string;
  riskLevel: RiskLevel;
  store: {
    id: string;
    name: string;
    location: string;
  };
  camera: {
    id: number;
    location: string;
  };
  detection_video: string;
}
