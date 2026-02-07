import {
    Text,
    View,
} from 'react-native';
import { yeeHa } from "../yeeHa.js";

// input air quality
export function YeeHa({num}) {
    //processing
    let result = yeeHa(num);
    // output the equipment
    return (
    <View>
      <Text>
        {num}? {result}
      </Text>
    </View>
  );
}