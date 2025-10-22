import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {colors} from '@/constants/colors';
import CustomMaker from '../common/CustomMaker';
import useThemeStore, {Theme} from '@/store/theme';

interface MakerColorInputProps {
  color: string;
  score: number;
  onChangeColor: (value: string) => void;
}

export default function MakerColorInput({
  color,
  score,
  onChangeColor,
}: MakerColorInputProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.makerLabel}>마커 선택</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.makerInputScroll}>
          {[
            colors[theme].PINK_400,
            colors[theme].BLUE_400,
            colors[theme].YELLOW_400,
            colors[theme].GREEN_400,
            colors[theme].PURPLE_400,
          ].map(selectColor => {
            return (
              <Pressable
                key={selectColor}
                style={[
                  styles.makerBox,
                  color === selectColor && styles.pressedMaker,
                ]}
                onPress={() => onChangeColor(selectColor)}>
                <CustomMaker color={selectColor} score={score} />;
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      borderWidth: 1,
      borderColor: colors[theme].GRAY_200,
      padding: 15,
    },
    makerLabel: {
      marginBottom: 15,
      color: colors[theme].GRAY_700,
    },
    makerInputScroll: {
      flexDirection: 'row',
      gap: 20,
    },
    makerBox: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 50,
      height: 50,
      borderRadius: 6,
      backgroundColor: colors[theme].GRAY_100,
    },
    pressedMaker: {
      borderWidth: 2,
      borderColor: colors[theme].RED_500,
    },
  });
