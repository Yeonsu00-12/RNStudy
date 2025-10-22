import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {ActionSheet} from '../common/ActionSheet';
import {colors} from '@/constants/colors';
import useFilterStore from '@/store/filter';
import useThemeStore from '@/store/theme';

interface MarkerFilterActionProps {
  isVisible: boolean;
  hideAction: () => void;
}

export default function MarkerFilterAction({
  isVisible,
  hideAction,
}: MarkerFilterActionProps) {
  const {theme} = useThemeStore();

  const [filterCondition, setFilterCondition] = useState('색상');
  const {filters, setFilters} = useFilterStore();

  const handleFilter = (name: string) => {
    setFilters({...filters, [name]: filters[name]});
  };

  return (
    <ActionSheet
      isVisible={isVisible}
      hideAction={hideAction}
      animationType="fade">
      <ActionSheet.Background>
        <ActionSheet.Container>
          <ActionSheet.Title>마커 필터링</ActionSheet.Title>
          <ActionSheet.Divider />
          <View style={styles.filterContainer}>
            {['색상', '평점'].map(condition => (
              <ActionSheet.Filter
                key={condition}
                isSelected={filterCondition === condition}
                onPress={() => setFilterCondition(condition)}>
                {condition}
              </ActionSheet.Filter>
            ))}
          </View>
          <ActionSheet.Divider />
          {filterCondition === '색상' && (
            <>
              {[
                colors[theme].PINK_400,
                colors[theme].YELLOW_400,
                colors[theme].GREEN_400,
                colors[theme].BLUE_400,
                colors[theme].PURPLE_400,
              ].map(color => (
                <ActionSheet.Checkbox
                  key={color}
                  icon={
                    <View style={[styles.marker, {backgroundColor: color}]} />
                  }
                  isChecked={filters[color]}
                  onPress={() => handleFilter(color)}
                />
              ))}
            </>
          )}
          {filterCondition === '평점' && (
            <>
              {['1', '2', '3', '4', '5'].map(scroe => (
                <ActionSheet.Checkbox
                  key={scroe}
                  isChecked={filters[scroe]}
                  onPress={() => handleFilter(scroe)}>
                  {scroe}점
                </ActionSheet.Checkbox>
              ))}
            </>
          )}
          <ActionSheet.Divider />
          <ActionSheet.Button onPress={hideAction}>완료</ActionSheet.Button>
        </ActionSheet.Container>
      </ActionSheet.Background>
    </ActionSheet>
  );
}

const styles = StyleSheet.create({
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    justifyContent: 'space-around',
  },
  marker: {
    width: 20,
    height: 20,
    borderRadius: 20,
  },
});
