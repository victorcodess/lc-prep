/**
 * @param {number[]} nums
 * @return {number}
 */
var minArraySum = function(nums) { // Time: O(n + mlog(m)), Space: O(m)
    const max = Math.max(...nums);
    const best = new Array(max + 1).fill(0);

    for (let num of nums) {
        best[num] = num;
    }

    for (let i = 1; i <= max; i++) {
        if (best[i] !== i) continue;

        for (let j = i; j <= max; j += i) {
            if (best[j] === j) {
                best[j] = i;
            }
        }

    }

    let total = 0;

    for (let num of nums) {
        total += best[num];
    }

    return total;
};