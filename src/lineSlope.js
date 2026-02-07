export function slope(x1, y1, x2, y2) {
  // processing
  let result = 0;
  let rise = y2 - y1;
  let run = x2 - x1;

    result = rise / run;

  // output
  return result;
}
