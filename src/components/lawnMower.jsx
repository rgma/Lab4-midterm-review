import { Text, View } from 'react-native';
import { mowTime } from '../lawnMower.js'; 

export function MowTimeDisplay({ width, length, speed }) {
  let minutes = mowTime(width, length, speed);

  return (
    <View>
      <Text>
        A {width}m × {length}m lawn at {speed} meters/min
        takes {minutes} minutes to mow
      </Text>
    </View>
  );
}