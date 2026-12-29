function maxNumFromSubArray(nums) {
    if (nums.length === 0) return null;

    // Initialize both variables with the first element.
    // This is because the first element is the smallest possible subarray.
    let max = nums[0];
    let sum = nums[0];
    for (let i = 1; i < nums.length; i++) {
        let current = nums[i];
        sum = Math.max(current, sum + current);
        max = Math.max(max, sum);
    }
    return max;
}

console.log(maxNumFromSubArray([-2,1,-3,4,-1,2,1,-5,4]));