// 5. Write a function to flatten a deeply nested array without using flat().
function flattenArray(arr) {
    const flattenArr = [];
    if(Array.isArray(arr)) {
        arr.map((each, index) => {
            if(!Array.isArray(each)) {
                flattenArr.push(each);
            } else {
                flattenArray(each);
            }
            
        })
    }
   return flattenArr;
}

console.log(flattenArray([1,5, [3,2, [4,60,3,0], [3,6,3]], 4, 4]));

//2. using flat method
const flattenArr2 = [1,5, [3,2, [4,60,3,0], [3,6,3]], 4, 4];
console.log(flattenArr2.flat(Infinity));

//3. using reduce method
const flattenArr3 = [1,5, [3,2, [4,60,3,0], [3,6,3]], 4, 4];
console.log(flattenArr3.reduce((acc, each) => {
    if(Array.isArray(each)) {
        return acc.concat(each);
    }
    return acc.concat(each);
}, []));