import {LatLng, MapMarkerProps} from 'react-native-maps';

declare module 'react-native-maps' {
  export interface MyMapMakerProps extends MapMarkerProps {
    coordinate?: LatLng;
  }
}
