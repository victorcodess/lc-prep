/**
 * @param {number[]} nums
 * @return {number[]}
 */
// var productExceptSelf = function(nums) { // Time: O(n), Space: O(n)
//     const n = nums.length;
//     const pre = new Array(n + 1).fill(1);
//     const suf = new Array(n + 1).fill(1);

//     let prod = 1;

//     for (let i = 0; i < n; i++) {
//         prod *= nums[i];

//         pre[i + 1] = prod;
//     }

//     prod = 1;

//     for (let i = n - 1; i >= 0; i--) {
//         prod *= nums[i];

//         suf[i] = prod;
//     }

//     const res = [];

//     for (let i = 0; i < n; i++) {
//         const postProd = pre[i] * suf[i + 1];
//         res[i] = postProd;
//     }

//     return res;
// };

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(nums) { // Time: O(n), Space: O(1)
    const n = nums.length;
    const res = new Array(n).fill(1);

    let prod = 1;

    for (let i = 0; i < n; i++) {
        res[i] = prod;
        prod *= nums[i];
    }

    prod = 1;

    for (let i = n - 1; i >= 0; i--) {
        res[i] *= prod;
        prod *= nums[i];
    }

    return res;
};