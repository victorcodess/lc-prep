/**
 * @param {number[]} time
 * @param {number} totalTrips
 * @return {number}
 */
var minimumTime = function(time, totalTrips) { // Time: O(nlog(m)), Space: O(1)
    let l = 1;
    let r = Math.min(...time) * totalTrips;

    function canWork(t) {
        let trips = 0;

        for (let bus of time) {
            trips += Math.floor(t / bus);

            if (trips >= totalTrips) return true;
        }

        return false;
    }

    while (l < r) {
        const mid = Math.floor((l + r) / 2);

        if (canWork(mid) === true) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }

    return l;
};
