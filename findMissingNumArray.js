// find the missing number in the array

// n(n+1)/2 - sum of array = missing number
// And sum of array 
// subtract the sum of array from the sum of n natural numbers

const arr = [3, 1, 2, 5, 6];
const N = arr.length + 1;

const sum = (N*(N+1))/2;
const arrSum =  arr.reduce((a,b) => a+b);
console.log(sum - arrSum, 'result')


function missingNumbersHanlder(arr2) {
    
    // find the missing two numbers in the array
    arr2 = arr2.sort();
    // find nth number to find sum of nth numbers 
    const N2 = arr2[arr2.length -  1];
    const sum2 = (N2*(N2+1))/2;
    const arr2Sum = arr2.reduce((a,b) => a+b);
    
    console.log(sum2 - arr2Sum, 'result2')


    const missingNumbers = [];
    for (let i = 1; i <= N2; i++) {
        if (!arr2.includes(i)) {
            missingNumbers.push(i);
        }
    }
  return missingNumbers;
}

const arr2 = [1, 2, 5, 6];
console.log(missingNumbersHanlder(arr2));
