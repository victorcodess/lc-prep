/**
 * @param {number} num
 * @return {string}
 */
var intToRoman = function(num) { // Time: O(k), Space: O(k)
    const res = [];

    const digs = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const syms = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];

    for (let i = 0; i < digs.length; i++) {
        const dig = digs[i];

        if (dig > num) continue;

        while (dig <= num) {
            res.push(syms[i]);
            num -= dig;
        }
    }

    return res.join("");
};