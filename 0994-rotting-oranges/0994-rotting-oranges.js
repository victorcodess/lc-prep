/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function(grid) { // Time: O(n * m), Space: O(n * m)
    const N = grid.length;
    const M = grid[0].length;
    const queue = [];
    let good = 0;

    for (let r = 0; r < N; r++) {
        for (let c = 0; c < M; c++) {
            if (grid[r][c] === 2) {
                queue.push([r, c, 0]);
            }

            if (grid[r][c] === 1) {
                good++;
            }
        }
    }

    let head = 0;
    let maxT = 0;
    const dirs = [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0],
    ];

    while (head < queue.length) {
        const [r, c, t] = queue[head++];

        maxT = Math.max(maxT, t);

        for (let [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr < 0 || nr >= N || nc < 0 || nc >= M) continue;
            if (grid[nr][nc] !== 1) continue;

            queue.push([nr, nc, t + 1]);
            good--;
            grid[nr][nc] = 2;
        }
    }

    return good === 0 ? maxT : -1;
};