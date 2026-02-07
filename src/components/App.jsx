import {Hello} from './Hello.jsx';
import { SnowRemoval } from './SnowRemoval.jsx';
import {Sqft2AcresDisplay} from './Sqft2Acres.jsx'; 
import { MowTimeDisplay } from './lawnMower.jsx';
import { AirQuality } from './airQuality.jsx';
import { YeeHa } from './yeeHa.jsx';
import { SlopeDisplay } from './lineSlope.jsx';

import {
View
} from 'react-native';

export default function App() {
  return (
    <View>
      <Hello name="Rich" />
      <Hello />
      <Hello name="Biff" />
      <SnowRemoval cm={3} />

      {/* Test 3 conversions visually */}
      <Sqft2AcresDisplay sqft={43560} />
      <Sqft2AcresDisplay sqft={87120} />
      <Sqft2AcresDisplay sqft={21780} />

      <MowTimeDisplay width={10} length={10} speed={2} />
      <MowTimeDisplay width={20} length={20} speed={5} />
      <MowTimeDisplay width={15} length={10} speed={3} />

      <AirQuality aqi={75} />
      <AirQuality aqi={500} />
      <AirQuality aqi={250} />

      <YeeHa num = {9} /> 
      <YeeHa num = {14} /> 
      <YeeHa num = {21} /> 
      <YeeHa num = {8} /> 

      <SlopeDisplay x1={0} y1={0} x2={2} y2={2} />
      <SlopeDisplay x1={1} y1={2} x2={3} y2={6} />
      <SlopeDisplay x1={4} y1={1} x2={4} y2={5} />

    </View>
  );
}

