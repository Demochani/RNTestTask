import { NavigationProp, RouteProp } from '@react-navigation/native';

export type AlertsStackParamList = {
  Alerts: undefined;
  AlertDetails: { id: string };
};

export type AlertsStackNavigationProp = NavigationProp<AlertsStackParamList>;
export type AlertsStackRouteProp = RouteProp<AlertsStackParamList>;
