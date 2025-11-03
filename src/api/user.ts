import { IProfile } from '../models/profile';
import { privateApi } from './client';

export async function getProfileDetails() {
  return privateApi.get<IProfile>('/auth/me');
}
