import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import FeedItem from './FeedItem';
import useGetInfiniteFavorites from '@/hooks/queries/useGetInfiniteFavorites';

export default function FeedFavoriteList() {
  const {
    data: posts,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage, // 다음페이지를 가지고 오고 있는지 boolean으로 확인 가능.
    refetch,
  } = useGetInfiniteFavorites();
  const [isRefreshing, setIsRefresing] = useState(false);

  const handleEndReached = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handleRefresh = async () => {
    setIsRefresing(true);
    await refetch();
    setIsRefresing(false);
  };

  return (
    <FlatList
      data={posts?.pages.flat()}
      renderItem={({item}) => <FeedItem post={item} />}
      keyExtractor={item => String(item.id)}
      numColumns={2}
      contentContainerStyle={styles.contentContainer}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.5}
      onRefresh={handleRefresh}
      refreshing={isRefreshing}
      scrollIndicatorInsets={{right: 1}}
      indicatorStyle="black"
    />
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    padding: 15,
  },
});
