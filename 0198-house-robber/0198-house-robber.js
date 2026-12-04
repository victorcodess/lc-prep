/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function(nums) { // Time: O(n), Space: O(n)
    const memo = new Map();

    function dfs(i) {
        if (i >= nums.length) return 0;
        if (memo.has(i)) return memo.get(i);

        const take = nums[i] + dfs(i + 2);
        const skip = dfs(i + 1);

        const res = Math.max(take, skip);
        memo.set(i, res);
        return res;
    }

    return dfs(0);
};