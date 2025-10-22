import {View, Text} from 'react-native';
import React from 'react';
import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {getCalendarPosts, ResponseCalendarPost} from '@/api/post';
import {queryKeys} from '@/constants/key';
import {UseQueryCustomOptions} from '@/types/api';

export default function useGetCalendar(
  year: number,
  month: number,
  queryOptions?: UseQueryCustomOptions<ResponseCalendarPost>,
) {
  return useQuery({
    queryFn: () => getCalendarPosts(year, month),
    queryKey: [
      queryKeys.POST,
      queryKeys.GET_POSTS,
      queryKeys.GET_CALENDAR_POSTS,
      year,
      month,
    ],
    placeholderData: keepPreviousData, // 다음 데이터를 가져오기 전에 이전 데이터를 유지함으로써 깜박이는 이슈를 방지할 수 있음.
    ...queryOptions,
  });
}
