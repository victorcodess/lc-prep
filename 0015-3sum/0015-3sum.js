/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) { // Time: O(n * n), Space: O(k)
    nums.sort((a, b) => a - b);

    const res = [];

    for (let i = 0; i < nums.length; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        const num = nums[i];


        const target = 0 - num;

        let l = i + 1;
        let r = nums.length - 1;

        while (l < r) {
            const sum = nums[l] + nums[r];

            if (sum > target) {
                r--;
            } else if (sum < target) {
                l++;
            } else {
                res.push([nums[i], nums[l], nums[r]]);
                while (l < r && nums[l] === nums[l + 1]) l++;
                while (l < r && nums[r] === nums[r - 1]) r--;
                
                l++;
                r--;
            }
        }
    }

    return res;
};