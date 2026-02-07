import { Text, View } from 'react-native';
import { sqft2Acres } from '../sqft2acres.js'; // import the function

export function Sqft2AcresDisplay({ sqft }) {
 
  let acres = sqft2Acres(sqft);

  return (
    <View>
      <Text>
        {sqft} square feet is {acres} acres
      </Text>
    </View>
  );
}






