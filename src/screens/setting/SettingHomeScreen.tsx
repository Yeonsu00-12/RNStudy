import {SafeAreaView, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SettingItem from '@/components/setting/SettingItem';
import {colors} from '@/constants/colors';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {SettingStackParamsList} from '@/types/navigation';
import useAuth from '@/hooks/queries/useAuth';
import useModal from '@/hooks/useModal';
import DarekModeActionSheet from '@/components/setting/DarekModeActionSheet';
import useThemeStorage from '@/hooks/useThemeStorage';
import useThemeStore from '@/store/theme';

type Navigation = NavigationProp<SettingStackParamsList>;

export default function SettingHomeScreen() {
  const {theme} = useThemeStore();
  const navigation = useNavigation<Navigation>();
  const {logoutMutation} = useAuth();
  const darkModeAction = useModal();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.space} />
        <SettingItem
          title="프로필 수정"
          onPress={() => navigation.navigate('EditProfile')}
        />
        <SettingItem title="다크모드" onPress={darkModeAction.show} />
        <SettingItem
          title="로그아웃"
          color={colors[theme].RED_500}
          onPress={() => logoutMutation.mutate(null)}
        />
        <DarekModeActionSheet
          isVisible={darkModeAction.isVisible}
          hideAction={darkModeAction.hide}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  space: {
    height: 30,
  },
});
