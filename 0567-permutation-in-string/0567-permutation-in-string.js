/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function(s1, s2) { // Time: O(n), Space: O(1)
   if (s1.length > s2.length) return false;

   const need = new Array(26).fill(0);

   function getIdx(ch) {
        return ch.charCodeAt(0) - "a".charCodeAt(0);
   }

   for (let ch of s1) {
        const idx = getIdx(ch);
        need[idx]++;
   }

   for (let i = 0; i < s2.length; i++) {
        const idx = getIdx(s2[i]);
        need[idx]--;

        if (i >= s1.length) {
            const endIdx = i - s1.length;
            const endCh = s2[endIdx];
            const chIdx = getIdx(endCh);
            need[chIdx]++;
        }

        if (need.every((x) => x === 0)) return true;
   }

   return false;
};
