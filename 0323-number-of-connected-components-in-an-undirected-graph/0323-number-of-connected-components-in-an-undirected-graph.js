/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var countComponents = function(n, edges) { // Time: O(V + a(E)), Space: O(V)
    const root = [];
    const sizes = new Array(n).fill(1);

    for (let i = 0; i < n; i++) root[i] = i;

    function find(node) {
        while (root[node] !== node) {
            node = root[node];
        }

        return node;
    }

    function union(A, B) {
        if (sizes[B] > sizes[A]) {
            [A, B] = [B, A];
        }

        root[B] = root[A];
        sizes[A] += sizes[B];
    }

    for (let [a, b] of edges) {
        const rootA = find(a);
        const rootB = find(b);

        union(rootA, rootB);
    }

    let count = 0;

    for (let i = 0; i < n; i++) if (root[i] === i) count++;

    return count;
};