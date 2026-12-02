/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function(nums) { // Time: O(n), Space: O(1)
    let minC = Infinity;
    let l = 0;
    let n = nums.length;

    for (let r = 0; r < n; r++) {
        if (r < n - 1 && nums[r] === nums[r + 1]) continue;

        if (r > 0 && l < n - 1) {
            const block = r - l + 1;
            const cost = (n - block) * nums[r];

            minC = Math.min(minC, cost);
        }

        l = r + 1;
    }

    return minC;
};