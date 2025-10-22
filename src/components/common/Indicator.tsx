import {
  ActivityIndicator,
  ActivityIndicatorProps,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import {colors} from '@/constants/colors';
import useThemeStore from '@/store/theme';

export default function Indicator({
  size = 'small',
  color,
}: ActivityIndicatorProps) {
  const {theme} = useThemeStore();
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={color ?? colors[theme].GRAY_500} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
