import { mowTime } from "../src/lawnMower.js";

describe("calcuates time to mow a lawn", function () {
    it("tests 10 length 10 width 2 meters a minute", function () {
        let minutes = mowTime(10, 10, 2);
        expect(minutes).toBe(50);

    });
    it("tests 5 width 20 legnths 5 meters a minute", function(){
         let minutes = mowTime(5, 20, 5);
         expect(minutes).toBe(20);
    });
    
    it("tests 15 width 10 length 3 meters a minute", function(){
        let minutes = mowTime(15, 10, 3);
        expect(minutes).toBe(50);
    });
})