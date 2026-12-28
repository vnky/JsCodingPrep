//8. Find the longest substring without repeating characters.
function longestSubstring(str) {
    let left = 0;
    let maxLength = 0;
    let longestString = "";

    const set = new Set();

    for (let right = 0; right < str.length; right++) {
         const currentChar = str[right];
        // Step 1: Check whether the current character exists.
        if (set.has(currentChar)) {
        
            // Step 2: Shrink the window until duplicate is removed.
            while (set.has(currentChar)) {
                set.delete(str[left]);
                left++;
            }
        }
        
        // Step 3: Add current character.
        set.add(currentChar);

        // Step 4: Calculate window length.
        const windowLength = right - left + 1;
        console.log(set, 'str');

        // Step 5: Update longest substring.
        if (windowLength > maxLength) {
            maxLength = windowLength;
            longestString = str.substring(left, right + 1);
            console.log(longestString)
        }
    }

    return longestString;
}

console.log(longestSubstring("pwwkew")); // "wke"
console.log(longestSubstring("abcabcbb")); // "abc"
console.log(longestSubstring("pwwkew"));   // "wke"
console.log(longestSubstring("dvdf"));     // "vdf"
console.log(longestSubstring("abba"));     // "ab"