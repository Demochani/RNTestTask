import { NavigationContainer } from '@react-navigation/native';
import { navigationRef } from './utils/navigationUtils';
import AppStack from './stacks/app';

const Navigation = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <AppStack />
    </NavigationContainer>
  );
};

export default Navigation;
