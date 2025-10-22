import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {StackScreenProps} from '@react-navigation/stack';
import {FeedStackParamList} from '@/types/navigation';
import useGetPost from '@/hooks/queries/useGetPost';
import ImageCarousal from '@/components/feed/ImageCarousal';

type Props = StackScreenProps<FeedStackParamList, 'ImageZoom'>;

export default function ImageZoomScreen({route}: Props) {
  const {id, index} = route.params;
  const {data: post} = useGetPost(id);
  return <ImageCarousal images={post?.imageUris ?? []} pressedIndex={index} />;
}

const styles = StyleSheet.create({});
