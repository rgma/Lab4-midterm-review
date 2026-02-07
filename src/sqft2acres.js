export function sqft2Acres(sqft) {
  let acres = sqft / 43560;
  return acres;
}

if (import.meta.main) {
  console.log(`sqft2Acres returns ${sqft2Acres(43560)}`);
}









