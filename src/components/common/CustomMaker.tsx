import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {LatLng, Marker, MyMapMakerProps} from 'react-native-maps';
import {colors} from '@/constants/colors';
import useThemeStore, {Theme} from '@/store/theme';

interface CustomMakerProps extends MyMapMakerProps {
  coordinate?: LatLng;
  color: string;
  score?: number;
}

export default function CustomMaker({
  coordinate,
  color,
  score = 5,
  ...props
}: CustomMakerProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);

  const makerView = (
    <View style={styles.container}>
      <View style={[styles.maker, {backgroundColor: color}]}>
        <View style={[styles.eye, styles.leftEye]} />
        <View style={[styles.eye, styles.rightEye]} />
        {score > 3 && <View style={[styles.mouth, styles.good]} />}
        {score === 3 && <View style={styles.soso} />}
        {score < 3 && <View style={[styles.mouth, styles.bad]} />}
      </View>
    </View>
  );
  return coordinate ? (
    <Marker coordinate={coordinate} {...props}>
      {makerView}
    </Marker>
  ) : (
    makerView
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      height: 35,
      width: 32,
      alignItems: 'center',
    },
    maker: {
      transform: [{rotate: '45deg'}],
      width: 27,
      height: 27,
      borderRadius: 27,
      borderColor: colors[theme].BLACK,
      borderBottomRightRadius: 1,
      borderWidth: 1,
    },
    eye: {
      position: 'absolute',
      backgroundColor: colors[theme].BLACK,
      width: 4,
      height: 4,
      borderRadius: 4,
    },
    leftEye: {
      top: 12,
      left: 5,
    },
    rightEye: {
      top: 5,
      left: 12,
    },
    mouth: {
      transform: [{rotate: '45deg'}],
      width: 12,
      height: 12,
      borderWidth: 1,
      borderRadius: 12,
      borderTopColor: 'rgba(225,225,225 / 0.01) ',
      borderBottomColor: 'rgba(225,225,225 / 0.01) ',
    },
    good: {
      marginLeft: 5,
      marginTop: 5,
      borderLeftColor: 'rgba(225,225,225 / 0.01) ',
    },
    bad: {
      marginLeft: 12,
      marginTop: 12,
      borderRightColor: 'rgba(225,225,225 / 0.01) ',
    },
    soso: {
      transform: [{rotate: '45deg'}],
      width: 8,
      height: 8,
      borderLeftColor: colors[theme].BLACK,
      borderLeftWidth: 1,
      marginLeft: 13,
      marginTop: 13,
    },
  });
