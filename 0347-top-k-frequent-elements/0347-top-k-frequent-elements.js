/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function(nums, k) { // Time: O(n), Space: O(n)
    const map = new Map();
    const buckets = new Array(nums.length + 1).fill(null).map(() => []);

    for (let num of nums) {
        map.set(num, (map.get(num) || 0) + 1);
    }

    for (let [num, freq] of map) {
        buckets[freq].push(num);
    }

    const res = [];

    for (let i = buckets.length - 1; i >= 0; i--) {
        for (num of buckets[i]) {
            if (res.length === k) break;
            res.push(num);
        }
    }
    
    return res;
};