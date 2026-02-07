export function mowTime(width, length, sqMetersPerMinute) {
  // calculate total area 
  let area = width * length;

  // calculate time 
  let time = area / sqMetersPerMinute;

  return time;
}

if (import.meta.main) {
console.log(`mowTime returns ${mowTime(10, 10, 2)}`);
}