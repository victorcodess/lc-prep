/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function(temperatures) { // Time: O(n), Space: O(n)
    const n = temperatures.length;
    const stack = [];
    const res = new Array(n).fill(0);

    for (let i = 0; i < n; i++) {
        const curr = temperatures[i];

        if (!stack.length) {
            stack.push([curr, i]);
        } else {
            while (stack.length && curr > stack[stack.length - 1][0]) {
                const [prev, pIdx] = stack.pop();
                res[pIdx] = i - pIdx;
            }

            stack.push([curr, i]);
        }
    }

    return res;
};