/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function(nums, k) { // Time: O(n), Space: O(n)
    let sum = 0;
    const prefixS = new Map();
    prefixS.set(0, 1);

    let count = 0;

    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];

        if (prefixS.has(sum - k)) {
            count += prefixS.get(sum - k);
        }

        prefixS.set(sum, (prefixS.get(sum) || 0) + 1);
    }

    return count;
};