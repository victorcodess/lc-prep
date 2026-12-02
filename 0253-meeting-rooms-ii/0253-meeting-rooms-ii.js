/**
 * @param {number[][]} intervals
 * @return {number}
 */
var minMeetingRooms = function(intervals) { // Time: O(nlog(n)), Space: O(n)
    intervals.sort((a, b) => a[0] - b[0]);
    const minHeap = new MinPriorityQueue((meet) => meet[1]);

    for (let [s, e] of intervals) {
        if (!minHeap.isEmpty() && minHeap.front()[1] <= s) {
            minHeap.dequeue();
        }

        minHeap.enqueue([s, e]);
    }

    return minHeap.size();
};