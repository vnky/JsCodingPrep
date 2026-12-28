//6. Find the first non-repeating character in a string.
// const str = "aabbcdeff"; --> c


function firstNonRepeatingString(str) {
    const map = new Map();

    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        // setting the value in map and incrementing the value by 1
        map.set(char, (map.get(char) || 0) + 1);
    }

    for (const [key, value] of map) {
        // checking if the value is 1 then return the key
        if (value === 1) {
            return key;
        }
    }

    return null;
}

console.log(firstNonRepeatingString("aabbcdeff")); // c
console.log(firstNonRepeatingString("aabbcc"));    // null



// Firs RAW version of the my code
function firstNonRepeatingString(str) {
    const strArr = str.split(''); let map = new Map;
    for (var i =0; i < strArr.length; i++ ) { 
        const each = strArr[i];
        // setting the value in map and incrementing the value by 1
        map.set(each, (map.get(each) || 0 ) + 1);
    };
    for(const [key, value] of map) {
        // checking if the value is 1 then return the key
        if(value == 1) { return key };
    }
   
    
}
console.log(firstNonRepeatingString('awabbcdeff'));
console.log(firstNonRepeatingString('awwZwabbcdeff'));