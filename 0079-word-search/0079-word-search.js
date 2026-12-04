/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
var exist = function(board, word) { // Time: O(n * m), Space: O(n * m)
    const N = board.length;
    const M = board[0].length;
    const visited = new Set();

    const dirs = [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0],
    ]

    function dfs(r, c, idx) {
        const key = r + "," + c;
        if (visited.has(key)) return false;
        visited.add(key);

        if (idx >= word.length - 1) return true;
        
        for (let [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr < 0 || nr >= N || nc < 0 || nc >= M) continue;
            if (board[nr][nc] !== word[idx + 1]) continue;

            if (dfs(nr, nc, idx + 1) === true) return true;
        }

        visited.delete(key);
        return false;
    }

    for (let r = 0; r < N; r++) {
        for (let c = 0; c < M; c++) {
            if (board[r][c] === word[0]) {
                if (dfs(r, c, 0) === true) return true;
            }
        }
    }

    return false;
};