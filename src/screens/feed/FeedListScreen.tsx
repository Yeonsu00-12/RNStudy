import React, {Suspense} from 'react';
import {SafeAreaView, StyleSheet, Text} from 'react-native';
import FeedList from '@/components/feed/FeedList';
import Indicator from '@/components/common/Indicator';
import RetryErrorBundory from '@/components/common/RetryErrorBundory';

function FeedListScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <RetryErrorBundory>
        <Suspense fallback={<Indicator size={'large'} />}>
          <FeedList />
        </Suspense>
      </RetryErrorBundory>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default FeedListScreen;
