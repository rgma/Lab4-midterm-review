import {
    Text,
    View,
} from 'react-native';
import { airQuality } from "../airQuality.js";

// input air quality
export function AirQuality({aqi}) {
    //processing
    let quality = airQuality(aqi);
    // output the equipment
    return (
    <View>
      <Text>
        {aqi} means that the air quality is: {quality}
      </Text>
    </View>
  );
}