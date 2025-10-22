import {createPost} from '@/api/post';
import queryClient from '@/api/queryClient';
import {queryKeys} from '@/constants/key';
import {UseMutationCustomOptions} from '@/types/api';
import {Marker} from '@/types/domain';
import {useMutation} from '@tanstack/react-query';

export default function useMutateCreatePost(
  mutationOptions?: UseMutationCustomOptions,
) {
  return useMutation({
    mutationFn: createPost,
    onSuccess: newPost => {
      // 캐시무효화 방법
      queryClient.invalidateQueries({
        queryKey: [queryKeys.POST, queryKeys.GET_POSTS],
      });

      // 캐시 직접 업데이트 방식
      queryClient.setQueriesData<Marker[]>(
        {queryKey: [queryKeys.MARKER, queryKeys.GETMARKERS]},
        exisitingMarkers => {
          const newMarker = {
            id: newPost.id,
            latitude: newPost.latitude,
            longitude: newPost.longitude,
            color: newPost.color,
            score: newPost.score,
          };
          return exisitingMarkers
            ? [...exisitingMarkers, newMarker]
            : [newMarker];
        },
      );
    },
    ...mutationOptions,
  });
}
