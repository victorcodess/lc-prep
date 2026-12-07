/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minDistance = function(word1, word2) { // Time: O(n * m), Space: O(n * m)
    const memo = new Map();
    const A = word1;
    const B = word2;

    function dfs(i, j) {
        if (i === A.length && j === B.length) return 0;
        if (i > A.length) return B.length - j;
        if (j > B.length) return A.length - i;

        const key = i + "," + j;
        if (memo.has(key)) return memo.get(key);

        let res = 0;

        if (A[i] === B[j]) {
            res = dfs(i + 1, j + 1);
        } else {
            const insert = 1 + dfs(i, j + 1);
            const del = 1 + dfs(i + 1, j);
            const replace = 1 + dfs(i + 1, j + 1);

            res = Math.min(insert, del, replace);
        }

        memo.set(key, res);
        return res;
    }

    return dfs(0, 0);
};