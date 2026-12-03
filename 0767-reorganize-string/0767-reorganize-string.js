/**
 * @param {string} s
 * @return {string}
 */
var reorganizeString = function(s) { // Time: O(nlog(k)), Space: O(k)
    const res = [];
    const maxHeap = new MaxPriorityQueue((ch) => ch[1]);
    const map = new Map();

    for (let ch of s) {
        map.set(ch, (map.get(ch) || 0) + 1);

        if (map.get(ch) > Math.floor((s.length + 1) / 2)) return "";
    }

    for (let [ch, fr] of map) {
        maxHeap.enqueue([ch, fr]);
    }


    while (!maxHeap.isEmpty()) {
        const [ch1, fr1] = maxHeap.dequeue();

        if (res.length && ch1 === res[res.length - 1]) {
            const [ch2, fr2] = maxHeap.dequeue();

            res.push(ch2);

            if (fr2 - 1 > 0) maxHeap.enqueue([ch2, fr2 - 1]);
            maxHeap.enqueue([ch1, fr1]);
        } else {
            res.push(ch1);

            if (fr1 - 1 > 0) maxHeap.enqueue([ch1, fr1 - 1]);
        }

    }

    return res.join("");
};