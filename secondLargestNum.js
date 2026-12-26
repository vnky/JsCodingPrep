const arr = [10, 10, 5, 8];

// 1. Sort the array in descending order
const secondLargestNum = arr.sort((a, b) => b - a)[1];
console.log(secondLargestNum);



let nxtArr3 = [-5, 10, 10, 5, 14, 35, 44, 8];
function secondLargestNum3(arr) {
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if(arr[i] > largest) {
      secondLargest = largest;
      largest = arr[i];
    } 
    else if(arr[i] > secondLargest && arr[i] < largest) {
      secondLargest = arr[i];
    }
  }
  
  return secondLargest;
}

console.log(secondLargestNum3(nxtArr3));

