function getSum(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    const index = i;
    const element = numbers[index];
    sum = sum + element;
    console.log(index, element, sum);
  }
}

/*function getOddNumbersofanArray(numbers) {
  for (let i = 0; i < numbers.length; i++) {
    const index = i;
    const element = numbers[index];
    if (element % 2 === 0) {
      console.log(index, element);
    }
  }
}*/

function getOddNumbersofanArray(numbers) {
  for (let i = 0; i < numbers.length; i++) {
    const index = i;
    const element = numbers[index];
    if (element % 2 === 1) {
      console.log(index, element);
    }
  }
}

const myNumber = [12, 77, 97, 34, 66, 23, 900, 33];
getSum(myNumber);
getOddNumbersofanArray(myNumber);
