import {updatePost} from '@/api/post';
import queryClient from '@/api/queryClient';
import {queryKeys} from '@/constants/key';
import {UseMutationCustomOptions} from '@/types/api';
import {useMutation} from '@tanstack/react-query';

export default function useMutateUpdatePost(
  mutationOptions?: UseMutationCustomOptions,
) {
  return useMutation({
    mutationFn: updatePost,
    onSuccess: newPost => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.POST, queryKeys.GET_POST],
      });
      queryClient.invalidateQueries({
        queryKey: [queryKeys.MARKER, queryKeys.GETMARKERS],
      });
      // queryClient.invalidateQueries({
      //     queryKey: [queryKeys.POST, queryKeys.GET_POST, newPost.id],
      // })
      queryClient.setQueryData(
        [queryKeys.POST, queryKeys.GET_POST, newPost.id],
        newPost,
      );
    },
    ...mutationOptions,
  });
}
