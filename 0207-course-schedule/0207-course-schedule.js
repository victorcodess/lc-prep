/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function(numCourses, prerequisites) { // Time: O(v + e), Space: O(v + e)
    const visited = new Map();

    const graph = {};
    for (let i = 0; i < numCourses; i++) {
        graph[i] = [];
    }

    for (let [a, b] of prerequisites) {
        graph[b].push(a);
    }

    function findCycle(node) {
        if (visited.has(node)) return visited.get(node);
        visited.set(node, true);

        for (let next of graph[node]) {
            if (findCycle(next) === true) return true;
        }

        visited.set(node, false);
        return false;
    }

    for (let i = 0; i < numCourses; i++) {
        if (!visited.has(i) && findCycle(i) === true) return false;
    }

    return true;
};