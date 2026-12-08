/**
 * @param {character[]} tasks
 * @param {number} n
 * @return {number}
 */
var leastInterval = function(tasks, n) { // Time: O(t + log(26)), Space: O(t + 26)
    let time = 0;
    const maxHeap = new MaxPriorityQueue((task) => task[1]);
    const map = new Map();

    for (let t of tasks) {
        map.set(t, (map.get(t) || 0) + 1);
    }

    for (let [t, f] of map) {
        maxHeap.enqueue([t, f]);
    }

    const q = [];
    let head = 0;

    while (head < q.length || !maxHeap.isEmpty()) {
        if (head < q.length && q[head][2] <= time) {
            const [qt, qf, qtime] = q[head++];
            maxHeap.enqueue([qt, qf]);
        }

        if (maxHeap.isEmpty()) {
            time++;
            continue;
        }

        const [t, f] = maxHeap.dequeue();
        time++;

        if (f > 1) {
            q.push([t, f - 1, time + n]);
        }
    }

    return time;
};