// 12. Write a function to deep compare two objects and determine whether they are equal.

function compareObjects(obj1, obj2) {

    // Step 1: Check whether both references are identical
    if (obj1 === obj2) return true;

    // Step 2: Handle null and different types
    if (obj1 === null || obj2 === null) {
        return obj1 === obj2;
    }

    // Step 3: Get object keys
    const keysArr1 = Object.keys(obj1);
    const keysArr2 = Object.keys(obj2);

    // Step 4: Compare key lengths
    if (keysArr1.length !== keysArr2.length) {
        return false;
    }

    // Step 5: Iterate through keys
    for (const key of keysArr1) {

        // Check whether key exists in obj2
        if(!obj2.hasOwnProperty(key)) { return false }


        // Check whether values are nested objects
        if(typeof obj1[key] == 'object' && typeof obj2[key] == 'object') {
            if (!compareObjects(obj1[key], obj2[key])) {
                return false;
            }
        } else {
             if(obj1[key] != obj2[key]) {
                return false;
            }
        }


       

    }

    return true;
}

const obj1 = {
    abc: 'abcd',
    xyz: {
        test: 'testing'
    },
    arr: ['a', 'b']
};
const obj2 = {
    abcxx: 'abcd',
    xyz: {
        test: 'testing'
    },
    arr: ['a', 'b']
};

console.log(compareObjects(obj1, obj2));
// console.log(compareObjects(
//     { a: 1, b: { c: 2 } },
//     { a: 1, b: { c: 3 } }
// ));

// console.log(compareObjects(
//     { a: [1, 2, 3] },
//     { a: [1, 2, 3] }
// ));

// console.log(compareObjects(
//     { a: 1, b: 2 },
//     { b: 2, a: 1 }
// )); 

// console.log(compareObjects(
//     { a: null },
//     { a: {} }
// ));