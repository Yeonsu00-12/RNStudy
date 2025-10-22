import useAuth from '@/hooks/queries/useAuth';
import AuthNavigation from './AuthNavigation';
import DrawerNavigation from './DrawerNavigation';
import RetryErrorBundory from '@/components/common/RetryErrorBundory';
import {NavigationContainer} from '@react-navigation/native';

function RootNavigation() {
  const {isLogin} = useAuth();

  return (
    <RetryErrorBundory>
      <NavigationContainer>
        {isLogin ? <DrawerNavigation /> : <AuthNavigation />}
      </NavigationContainer>
    </RetryErrorBundory>
  );
}

export default RootNavigation;
