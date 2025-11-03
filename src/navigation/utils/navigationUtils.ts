import {
  createNavigationContainerRef,
  StackActions,
} from '@react-navigation/native';
import { AppStackParamList } from '../stacks/app/types';
import { AlertsStackParamList } from '../stacks/alerts/types';

export const navigationRef = createNavigationContainerRef<
  AppStackParamList & AlertsStackParamList
>();

export function replace(
  name: keyof AppStackParamList,
  params?: Record<string, any>,
) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(StackActions.replace(name, params));
  }
}
