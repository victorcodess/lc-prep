/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestOnes = function(nums, k) { // Time: O(n), Space: O(1)
    let l = 0;
    let maxO = 0;
    let zeros = 0;

    for (let r = 0; r < nums.length; r++) {
        if (nums[r] === 0) zeros++
        
        while (zeros > k) {
            if (nums[l] === 0) zeros--;
            l++;
        }

        const len = r - l + 1;
        maxO = Math.max(maxO, len);
    }

    return maxO;
};