import {deletePost} from '@/api/post';
import queryClient from '@/api/queryClient';
import {queryKeys} from '@/constants/key';
import {UseMutationCustomOptions} from '@/types/api';
import {Marker} from '@/types/domain';
import {useMutation} from '@tanstack/react-query';

export default function useMutateDelete(
  mutationOptions?: UseMutationCustomOptions,
) {
  return useMutation({
    mutationFn: deletePost,
    onSuccess: deleteId => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.POST, queryKeys.GET_POSTS],
      });
      // queryClient.invalidateQueries({
      //   queryKey: [queryKeys.MARKER, queryKeys.GETMARKERS],
      // });
      queryClient.setQueryData<Marker[]>(
        [queryKeys.MARKER, queryKeys.GETMARKERS],
        existingMarkers =>
          existingMarkers?.filter(marker => marker.id !== deleteId),
      );
    },
    ...mutationOptions,
  });
}
