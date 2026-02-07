import { sqft2Acres } from "../src/sqft2acres.js";

describe("returns square feet to acres", function () {
  it("tests 1 acre", function () {
    let acres = sqft2Acres(43560);
    expect(acres).toBe(1);
  });

  it("tests 2 acres", function () {
    let acres = sqft2Acres(87120);
    expect(acres).toBe(2);
  });

  it("tests 3 acres", function () {
    let acres = sqft2Acres(130680);
    expect(acres).toBe(3);
  });
});