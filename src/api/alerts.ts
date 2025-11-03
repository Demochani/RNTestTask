import { IConcealmentAlert } from '../models/concealmentAlert';
import { IFaceDetectionAlert } from '../models/faceDetectionAlert';
import { privateApi } from './client';

export type Alert = IFaceDetectionAlert | IConcealmentAlert;

export async function getAlerts(lastSync: string | null) {
  return privateApi.get<{ alerts: Alert[]; lastSync: string }>(
    `/alerts?since=${lastSync}`,
  );
}

export function confirm(id: string, match: boolean = true) {
  return privateApi.patch(`/alerts/${id}/confirm?match=${match}`);
}
