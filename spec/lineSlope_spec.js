import { slope } from "../src/lineSlope.js";

describe("slope calculate rise/run", function () {

    it("tests 0,0 to 2,2", function () {
        let slp = slope(0, 0, 2, 2);
        expect(slp).toBe(1);
    });

    it("tests 1,2 to 3,6", function () {
        let slp = slope(1, 2, 3, 6);
        expect(slp).toBe(2);
    });

    it("tests vertical line from 4,1 to 4,5", function () {
    let slp = slope(0, 5, 4, 5);
        expect(slp).toBe(0);
    });

});