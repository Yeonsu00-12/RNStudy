import {StyleSheet, Text, View} from 'react-native';
import React, {PropsWithChildren} from 'react';
import {useQueryErrorResetBoundary} from '@tanstack/react-query';
import CustomButton from './CustomButton';
import {ErrorBoundary} from 'react-error-boundary';
import {colors} from '@/constants/colors';
import useThemeStore, {Theme} from '@/store/theme';

export default function RetryErrorBundory({children}: PropsWithChildren) {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  const {reset} = useQueryErrorResetBoundary();
  return (
    <ErrorBoundary
      onReset={reset}
      fallbackRender={({resetErrorBoundary}) => (
        <View style={styles.container}>
          <Text style={styles.title}>잠시 후 다시 시도해주세요.</Text>
          <Text style={styles.description}>
            요청 사항을 처리하는데 실패했습니다.
          </Text>
          <CustomButton
            label="다시 시도"
            variant="outlined"
            onPress={resetErrorBoundary}
            style={{width: '50%'}}
          />
        </View>
      )}>
      {children}
    </ErrorBoundary>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      backgroundColor: colors[theme].WHITE,
    },
    title: {
      fontSize: 18,
      fontWeight: '600',
      color: colors[theme].BLACK,
    },
    description: {
      fontSize: 15,
      color: colors[theme].GRAY_500,
    },
  });
