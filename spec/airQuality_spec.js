import { airQuality } from "../src/airQuality.js";

describe("Checks air quality level from AQI", function () {
         it("tests good air quality", function () {
        let AQI = airQuality(25);
        expect(AQI).toBe("Good");
    });

    it("tests moderate air quality", function () {
        let AQI = airQuality(75);
        expect(AQI).toBe("Moderate");
    });

    it("tests unhealthy for sensitive groups", function () {
        let AQI = airQuality(125);
        expect(AQI).toBe("Unhealthy for Sensitive Groups");
    });

    it("tests unhealthy air quality", function () {
        let AQI = airQuality(175);
        expect(AQI).toBe("Unhealthy");
    });

    it("tests very unhealthy air quality", function () {
        let AQI = airQuality(250);
        expect(AQI).toBe("Very Unhealthy");
    });

    it("tests hazardous air quality", function () {
        let AQI = airQuality(350);
        expect(AQI).toBe("Hazardous");
    });

});
