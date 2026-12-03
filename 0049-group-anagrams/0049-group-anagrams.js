/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) { // Time: O(n * l), Space: O(n)
    const groups = new Map();

    for (let s of strs) {
        const arr = new Array(26).fill(0);

        for (let ch of s) {
            const code = ch.charCodeAt(0) - "a".charCodeAt(0);
            arr[code] += 1;
        }

        const key = arr.join(",");
        if (!groups.has(key)) {
            groups.set(key, []);
        }

        groups.get(key).push(s);
    }

    const res = [];
    for (let [key, grp] of groups) {
        res.push(grp);
    }

    return res;
};