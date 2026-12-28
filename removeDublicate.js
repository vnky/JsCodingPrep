//. Write a function to remove duplicate elements 
// from an array without using Set.

const arr = [1,3,4,44,55,55,33,44,4,44,1];
const set = new Set(arr);
//console.log([...set]);



// using filter and object reference to check if the element is already in the object
const obj = {}; 
const filered = arr.filter((each, index) => {
   if(!Object.hasOwn(obj, each)) { obj[each] = each; return each } ;
    
  }        
);

// using forEach and object reference to check if the element is already in the object
// and push the element to the new array
let arr2 = [];
arr.forEach((each, index) => {
   if(!Object.hasOwn(obj, each)) { obj[each] = each; arr2.push(each); };
  }        
);
console.log(arr2);

// Best way to remove duplicate elements from an array
const resultArr = arr.filter((each, index) => { 
    return arr.indexOf(each) === index;
});
console.log(resultArr, 'new Arr');


// Find all duplicate elements in an array
const duplicateElements = arr.filter((each, index) => {
    return arr.indexOf(each) !== index;
});
console.log(duplicateElements, 'duplicate elements');