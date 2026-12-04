/**
 * @param {number} x
 * @return {number}
 */
var reverse = function(x) { // Time: O(1), Space: O(1)
    const MIN = -(2 ** 31);
    const MAX = (2 ** 31) - 1;

    let res = 0;

    while (x !== 0) {
        const dig = x % 10;
        x = Math.trunc(x / 10);

        if (res > Math.trunc(MAX / 10) || res < Math.trunc(MIN /10)) return 0;
        if (res === Math.trunc(MAX / 10) && dig > 7) return 0;
        if (res === Math.trunc(MIN / 10) && dig < -8) return 0;

        res = (res * 10) + dig;
    }

    return res;
};