/**
 * @param {number[]} nums
 * @return {number}
 */
// var minimumAverageDifference = function(nums) { // Time: O(n), Space: O(n)
//     const n = nums.length;
//     const pre = new Array(n).fill(0);
//     const suf = new Array(n).fill(0);
//     let sum = 0;

//     for (let i = 0; i < n; i++) {
//         sum += nums[i];
//         let avg = sum / (i + 1);

//         pre[i] = Math.floor(avg);
//     }

//     sum = 0;
//     let minA = [Infinity, -1];

//     for (let i = n - 1; i >= 0; i--) {
//         let avg = sum === 0 ? 0 : sum / (n - i - 1);
        
//         suf[i] = Math.floor(avg);
//         sum += nums[i];

//         let diff = Math.abs(pre[i] - suf[i])

//         if (diff <= minA[0]) {
//             minA = [diff, i];
//         }
//     }

//     return minA[1];
// };

var minimumAverageDifference = function(nums) { // Time: O(n), Space: O(1)
    const n = nums.length;
    let sumR = 0;
    let sumL = nums.reduce((a, b) => a + b, 0);
    let minA = [Infinity, -1];

    for (let i = 0; i < n; i++) {
        sumR += nums[i];
        let avgR = sumR === 0 ? 0 : sumR / (i + 1);

        sumL -= nums[i];
        let avgL = sumL === 0 ? 0 : sumL / (n - i - 1);

        let diff = Math.abs(Math.floor(avgR) - Math.floor(avgL));

        if (diff < minA[0]) {
            minA = [diff, i];
        } 
    }

    return minA[1];
};