// shallow clone 1 with spread operator
const original = {
    name: "John",
    age: 30,
    address: {
        city: "Chicago",
        state: "Illinois",
        addwess: {
            street: "123 Main St",
            zip: "60614"
        }
    },
    skills: ["JavaScript", "React"]
};

const original2 = ["John", 30, "Chicago", "Illinois", 
    { street: "123 Main St", zip: "60614" }, 
    ["JavaScript", "React"]
];
    

const shallowClone = { ...original };
shallowClone.address.city = "New York";
shallowClone.skills.push("Node.js");

// Shallow Clone 2 with object.assign
const shallowClone2 = Object.assign({}, original);
shallowClone2.address.city = "Los Angeles";
shallowClone2.skills.push("Python");


//  console.log(original);
// console.log(shallowClone2);





// Deep Clone
// Deep Clone with recursion

function deepClone(obj) {
    if (typeof obj !== 'object' || obj === null) {
        return obj;
    }
    const newObj = Array.isArray(obj) ? [] : {};
    for (const key in obj) {
        newObj[key] = deepClone(obj[key]);
    }
    return newObj;
}

const deepCloneObj = deepClone(original);
deepCloneObj.address.city = "Los Angeles 44";
deepCloneObj.skills.push("Python44");
deepCloneObj.address.addwess.street = "444 Main St";

console.log(original);
console.log(deepCloneObj);

const deepCloneObj2 = deepClone(original2);
deepCloneObj2[0] = "Jane";
deepCloneObj2[1] = 31;
deepCloneObj2[2] = "Los Angeles";
deepCloneObj2[3] = "California";
deepCloneObj2[4].street = "444 Main St";
deepCloneObj2[5].push("Python44");

console.log(original2);
console.log(deepCloneObj2);



