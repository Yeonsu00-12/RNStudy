import {getMarkers} from '@/api/maker';
import {queryKeys} from '@/constants/key';
import {UseQueryCustomOptions} from '@/types/api';
import {Marker} from '@/types/domain';
import {useQuery} from '@tanstack/react-query';

export default function useGetMakers(
  queryOptions?: UseQueryCustomOptions<Marker[]>,
) {
  return useQuery({
    queryFn: getMarkers,
    queryKey: [queryKeys.MARKER, queryKeys.GETMARKERS],
    ...queryOptions,
  });
}
