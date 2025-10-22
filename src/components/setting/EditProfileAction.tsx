import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {ActionSheet} from '@/components/common/ActionSheet';

interface EditProfileActionProps {
  isVisible: boolean;
  onChangeImage: () => void;
  hideAction: () => void;
}

export default function EditProfileAction({
  isVisible,
  onChangeImage,
  hideAction,
}: EditProfileActionProps) {
  return (
    <ActionSheet isVisible={isVisible} hideAction={hideAction}>
      <ActionSheet.Background>
        <ActionSheet.Container>
          <ActionSheet.Button onPress={onChangeImage}>
            앨범에서 사진 선택
          </ActionSheet.Button>
        </ActionSheet.Container>
        <ActionSheet.Container>
          <ActionSheet.Button onPress={hideAction}>취소</ActionSheet.Button>
        </ActionSheet.Container>
      </ActionSheet.Background>
    </ActionSheet>
  );
}

const styles = StyleSheet.create({});
