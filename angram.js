function isAnagram(str1, str2) {
    if (str1.length !== str2.length) {
      return false;
    }
  
    const str1Arr = str1.split('');
    const str2Arr = str2.split('');
  
    const map1 = new Map();
    const map2 = new Map();
  
    for (let i = 0; i < str1Arr.length; i++) {
      map1.set(str1Arr[i], (map1.get(str1Arr[i]) || 0) + 1);
    }
  
    for (let i = 0; i < str2Arr.length; i++) {
      map2.set(str2Arr[i], (map2.get(str2Arr[i]) || 0) + 1);
    }
  
//console.log(map1, map2);
// Next: Compare map1 and map2
  for (const [key, value] of map1) {
    // comparing map1 and map2
    // in map2 key should be present and value should be same
    if (!map2.has(key) || map2.get(key) !== value) {
      return false;
    }
    
  }
     return true;
  }
  
  console.log(isAnagram("listen", "silent")); // true
  console.log(isAnagram("hello", "world"));   // false