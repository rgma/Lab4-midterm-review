import { Text, View } from "react-native";
import { slope } from "../lineSlope.js"

export function SlopeDisplay({ x1, y1, x2, y2 }) {
  // processing
  let slp = slope(x1, y1, x2, y2);

  // output
  return (
    <View >
      <Text>
        ({x1},{y1}) and ({x2},{y2}) means the slope is {slp}
      </Text>
    </View>
  );
}