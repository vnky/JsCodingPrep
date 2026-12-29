//Given an array and an integer k, rotate the array to the right by K positions.
// const arr = [1, 2, 3, 4, 5, 6, 7];
// const k = 3;
// [5, 6, 7, 1, 2, 3, 4]

function rorateByK(arr, k) {
    // if k is greater than the length of the array, we need to rotate the array by k % arr.length
    let kk = k > arr.length ? k % arr.length : k;
    console.log(kk);
    // we need to rotate the array to the right by k positions
    let newArr = arr.splice(arr.length - kk, kk);
    newArr = newArr.concat(arr);
    return newArr;
}

// console.log(rorateByK([1, 2, 3, 4, 5, 6, 7, 8], 5));

// method 2 
// Do not modify the original array but return a new array
function rorateByK2(arr, k) {
    let kk = k % arr.length;
    console.log(kk);
    let newArr = arr.slice(arr.length - kk);

    console.log(newArr); // (8 - 5) = 3( slice starts from 3 and ends at 8)  [4, 5, 6, 7, 8]
    newArr = newArr.concat(arr.slice(0, arr.length - kk)); 
    // (0, 8 - 5) = 3( slice starts from 0 and ends at 3)  [1, 2, 3]
    // result array = [4, 5, 6, 7, 8, 1, 2, 3]
    return newArr;
}

console.log(rorateByK2([1, 2, 3, 4, 5, 6, 7, 8], 5));


//Given an array and an integer k, rotate the array to the right by K positions.
// const arr = [1, 2, 3, 4, 5, 6, 7];
// const k = 3;
// [5, 6, 7, 1, 2, 3, 4]


// plain javascript using split method
//Your approach (splitting into arrays) is O(n) time and O(n) extra space.
function rorateByK3(arr, k) {
    let kk = k > arr.length ? k % arr.length : k;
    console.log(kk, 'kk')
    let left =[]; let right = [];
     for(let i =0; i < arr.length; i++ ) {
         if(i > kk ) {
             left.push(arr[i]);
         } else {
             right.push(arr[i]);
         }
     }
     return left.concat(right);
 }
 
 
 rorateByK3([1, 2, 3, 4, 5], 8);

 

 // method 4
 // using reverse method
 function rorateByK4(arr, k) {
    let kk = k > arr.length ? k % arr.length : k;
    
 }
 
 rorateByK4([1, 2, 3, 4, 5], 8);


 // simple reverse array method
 function reverseArr(arr, left = 0, right) {
    right = arr.length - 1;
    while(left < right) {
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
    return arr;
}

console.log(reverseArr([1, 2, 3, 4, 5, 6, 7, 8]));



function reverseArr(arr, left = 0, right) {
    while(left < right) {
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
    return arr;
}


// reverse approach - O(n) time and O(1) extra space
// without using extra array or space
function rorateByK5(arr, k) {
   let kk = k % arr.length;
  reverseArr(arr, 0, arr.length - 1); // reverse the entire array
  reverseArr(arr, 0, kk-1 ); // reverse the first k elements
  reverseArr(arr, kk, arr.length - 1); // reverse the last arr.length - k elements
  return arr;
}
console.log(rorateByK5([1, 2, 3, 4, 5], 7));
console.log(rorateByK5([1, 2, 3, 4, 5, 6, 7, 8], 5));