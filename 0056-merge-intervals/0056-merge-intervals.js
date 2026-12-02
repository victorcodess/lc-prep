/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function(intervals) { // Time: O(nlog(n)), Space: O(n)
    intervals.sort((a, b) => a[0] - b[0]);
    const stack = [];

    for (let [s, e] of intervals) {
        if (!stack.length) {
            stack.push([s, e]);
        } else {
            if (stack[stack.length - 1][1] >= s) {
                stack[stack.length - 1][1] = Math.max(stack[stack.length - 1][1], e);
            } else {
                stack.push([s, e]);
            }
        }
    }

    return stack;
};