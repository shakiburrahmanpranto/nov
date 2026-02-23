/*function factorial(number) {
  for (let i = number; i >= 1; i--) {
    console.log(i);
  }
}
factorial(8);*/

function factorial(number) {
  let result = 1;
  for (let i = number; i >= 1; i--) {
    result = result * i;
    console.log(i);
  }
  return result;
}

const fact = factorial(8);
console.log("factorial of 8: ", fact);
