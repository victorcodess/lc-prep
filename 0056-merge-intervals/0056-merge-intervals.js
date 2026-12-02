/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function(intervals) { // Time: O(nlog(n)), Space: O(n)
    intervals.sort((a, b) => a[0] - b[0]);
    const stack = [];

    for (let [s, e] of intervals) {
        const n = stack.length;

        if (n === 0) {
            stack.push([s, e]);
        } else {
            if (stack[n - 1][1] >= s) {
                stack[n - 1][1] = Math.max(stack[n - 1][1], e);
            } else {
                stack.push([s, e]);
            }
        }
    }

    return stack;
};