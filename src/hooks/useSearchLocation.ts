import {View, Text} from 'react-native';
import React, {useEffect, useState} from 'react';
import {LatLng} from 'react-native-maps';
import axios from 'axios';
import Config from 'react-native-config';

type Meta = {
  total_count: number;
  pageable_count: number;
  is_end: boolean;
  same_name: {
    region: string[];
    keyword: string;
    selected_region: string;
  };
};

export type RegionInfo = {
  id: string;
  place_name: string;
  category_name: string;
  category_group_code: string;
  category_group_name: string;
  phone: string;
  address_name: string;
  road_address_name: string;
  x: string;
  y: string;
  place_url: string;
  distance: string;
};

type RegionResponse = {
  meta: Meta;
  documents: RegionInfo[];
};

export default function useSearchLocation(keyword: string, location: LatLng) {
  const [regionInfo, setRegionInfo] = useState<RegionInfo[]>([]);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [pageParams, setPageParams] = useState(1);

  const fetchNextPage = () => {
    setPageParams(prev => prev + 1);
  };

  const fetchPrevPage = () => {
    setPageParams(prev => prev - 1);
  };

  useEffect(() => {
    (async () => {
      try {
        const {data} = await axios.get<RegionResponse>(
          `https://dapi.kakao.com/v2/local/search/keyword.json?query=${keyword}&y=${location.latitude}&x=${location.longitude}&page=${pageParams}`,
          {
            headers: {
              Authorization: `KakaoAK ${Config.KAKAO_REST_API_KEY}`,
            },
          },
        );
        setHasNextPage(!data.meta.is_end); // true면 다음 페이지가 없는거고 있으면 false
        setRegionInfo(data.documents);
      } catch (error) {
        setRegionInfo([]);
      }

      keyword === '' && setPageParams(1);
    })();
  }, [keyword, location, pageParams]);

  return {regionInfo, pageParams, fetchNextPage, fetchPrevPage, hasNextPage};
}
