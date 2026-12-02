/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function(grid) { // Time: O(n * m), Space: O(1)
    const N = grid.length;
    const M = grid[0].length;
    let count = 0;

    const dirs = [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0],
    ];

    function explore(r, c) {
        grid[r][c] = "2";

        for (let [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr < 0 || nr >= N || nc < 0 || nc >= M) continue;
            if (grid[nr][nc] !== "1") continue;

            explore(nr, nc);
        }
    }

    for (let r = 0; r < N; r++) {
        for (let c = 0; c < M; c++) {
            if (grid[r][c] === '1') {
                explore(r, c)
                count++;
            }
        }
    }

    return count;
};