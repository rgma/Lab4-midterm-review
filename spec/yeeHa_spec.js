import { yeeHa } from "../src/yeeHa.js";

describe("yee_ha function returns correct string based on divisibility", function () {

    it("divisible by 3", function () {
        let result = yeeHa(9);
        expect(result).toBe("Yee");
    });

    it("divisible by 7", function () {
        let result = yeeHa(14);
        expect(result).toBe("Ha");
    });

    it("divisible by 3 and 7", function () {
        let result = yeeHa(21);
        expect(result).toBe("Yee Ha");
    });

    it("divisible by neither", function () {
        let result = yeeHa(8);
        expect(result).toBe("Nada");
    });

});