import PageNation from '@/components/map/PageNation';
import SearchInput from '@/components/map/SearchInput';
import SearchRegionResult from '@/components/map/SearchRegionResult';
import useSearchLocation from '@/hooks/useSearchLocation';
import useUserLocation from '@/hooks/useUserLocation';
import React, {useState} from 'react';
import {Keyboard, SafeAreaView, StyleSheet, View} from 'react-native';

function SearchLocationScreen() {
  const [keyword, setKeyword] = useState('');
  const [searchKeyword, setSearchKeyword] = useState('');
  const {userLocation} = useUserLocation();
  const {regionInfo, pageParams, fetchNextPage, fetchPrevPage, hasNextPage} =
    useSearchLocation(searchKeyword, userLocation); // 지역, 위치정보를 리턴하는 훅₩

  const handleSubmitKeyword = () => {
    setSearchKeyword(keyword);
    Keyboard.dismiss(); // 키보드 닫기
  };
  return (
    <View style={styles.container}>
      <SearchInput
        autoFocus
        placeholder="검색할 장소를 입력해주세요"
        value={keyword}
        onChangeText={setKeyword}
        onSubmit={handleSubmitKeyword}
      />
      <SearchRegionResult regionInfo={regionInfo} />
      <PageNation
        pageParams={pageParams}
        fetchNextPage={fetchNextPage}
        fetchPrevPage={fetchPrevPage}
        hasNextPage={hasNextPage}
        totalLength={regionInfo.length}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 15,
  },
});

export default SearchLocationScreen;
