/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var nextPermutation = function(nums) { // Time: O(n), Space: O(1)
    // find pivot (first decresing index) else set to -1
    let pivot = -1;

    for (let i = nums.length - 2; i >= 0; i--) {
        if (nums[i] < nums[i + 1]) {
            pivot = i;
            break;
        }
    }

    // if pivot exists, swap value with frist index greter than pivot
    if (pivot >= 0) {
        for (let j = nums.length - 1; j >= 0; j--) {
            if (nums[j] > nums[pivot]) {
                [nums[pivot], nums[j]] = [nums[j], nums[pivot]];
                break;
            }
        }
    }

    // reverse all values after pivot till end
    let l = pivot + 1;
    let r = nums.length - 1;

    while (l < r) {
        [nums[l], nums[r]] = [nums[r], nums[l]];
        l++;
        r--;
    }
};