/**
 * @param {number[]} arr
 * @return {number}
 */
var numOfSubarrays = function(arr) { // Time: O(n), Space: O(1)
    let oddPre = 0;
    let evenPre = 1;

    let sum = 0;
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];

        if (sum % 2 === 0) {
            count += oddPre;
            evenPre++;
        } else {
            count += evenPre;
            oddPre++;
        }
    }

    return count % ((10 ** 9) + 7);
};