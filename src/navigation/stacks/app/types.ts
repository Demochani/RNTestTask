import { NavigationProp } from '@react-navigation/native';

export type AppStackParamList = {
  AppInit: undefined;
  Unauthorized: undefined;
  AlertsStack: undefined;
};

export type AppStackNavigationProp = NavigationProp<AppStackParamList>;
