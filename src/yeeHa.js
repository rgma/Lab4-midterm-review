export function yeeHa(num) {
  let result;  

  if (num % 3 == 0 && num % 7 == 0) {
    result = "Yee Ha";
  } else if (num % 3 == 0) {
    result = "Yee";
  } else if (num % 7 == 0) {
    result = "Ha";
  } else {
    result = "Nada";
  }

  return result; 
}

console.log(`${yeeHa(17)}`);