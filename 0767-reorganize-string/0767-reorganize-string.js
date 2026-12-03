/**
 * @param {string} s
 * @return {string}
 */
var reorganizeString = function(s) { // Time: O(nlog(n)), Space: O(n)
    const res = [];
    const maxHeap = new MaxPriorityQueue((ch) => ch[1]);
    const map = new Map();

    for (let ch of s) {
        map.set(ch, (map.get(ch) || 0) + 1);
    }

    for (let [ch, fr] of map) {
        maxHeap.enqueue([ch, fr]);
    }

    let temp = [];

    while (!maxHeap.isEmpty()) {
        const [topCh, topFr] = maxHeap.dequeue();
        console.log(topCh, res, temp)

        if (res.length && topCh === res[res.length - 1]) return "";

        res.push(topCh);

        if (temp.length) {
            maxHeap.enqueue(temp);
            temp = [];
        }

        if (topFr - 1 > 0) {
            temp = [topCh, topFr - 1];
        }
    }

    return temp.length ? "" : res.join("");
};