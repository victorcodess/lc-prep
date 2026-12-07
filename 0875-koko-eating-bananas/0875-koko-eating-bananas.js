/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function(piles, h) { // Time: O(nlog(k)), Space: O(1)
    let l = 1;
    let r = Math.max(...piles);

    function canWork(k) {
        let time = 0;

        for (let pile of piles) {
            time += Math.ceil(pile / k);
        }

        return time <= h;
    }

    while (l < r) {
        const mid = Math.floor((l + r) / 2);

        if (canWork(mid)) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }

    return r;
};