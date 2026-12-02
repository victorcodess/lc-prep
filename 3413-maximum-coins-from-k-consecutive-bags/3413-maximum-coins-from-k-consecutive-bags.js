/**
 * @param {number[][]} coins
 * @param {number} k
 * @return {number}
 */
// var maximumCoins = function(coins, k) { // Time: O(n * n), Space: O(1)
//     let maxC = 0;
//     coins.sort((a, b) => a[0] - b[0]);

//     function sumCoins(s, e) {
//         let total = 0;

//         for (let [l, r, c] of coins) {
//             if (e < l) break;
//             if (r < s) continue;

//             const start = Math.max(l, s);
//             const end = Math.min(r, e);

//             total += (end - start + 1) * c;
//         }

//         return total;
//     }

//     for (let i = 0; i < coins.length; i++) {
//         const [l, r, c] = coins[i];

//         let starts = [l, r - k + 1]; 
//         let ends = [l + k - 1, r];

//         maxC = Math.max(sumCoins(starts[0], ends[0]), sumCoins(starts[1], ends[1]), maxC);
//     }

//     return maxC;
// };

var maximumCoins = function(coins, k) { // Time: O(nlog(n)), Space: O(1)
    coins.sort((a, b) => a[0] - b[0]);
    let maxC = 0;
    const n = coins.length;

    let sum = 0;
    let j = 0;

    function value([l, r, c]) {
        return (r - l + 1) * c;
    }

    // ending at r from front
    for (let i = 0; i < coins.length; i++) {
        sum += value(coins[i]);

        const start = coins[i][1] - k + 1;

        while (coins[j][1] < start) {
            sum -= value(coins[j]);
            j++;
        }
        
        const [l, r, c] = coins[j];
        const excess = Math.max(0, start - l) * c;

        maxC = Math.max(maxC, sum - excess);
    }

    sum = 0;
    j = n - 1;

    // starting at l from back
    for (let i = n - 1; i >= 0; i--) {
        sum += value(coins[i]);

        let end = coins[i][0] + k - 1;

        while (coins[j][0] > end) {
            sum -= value(coins[j]);
            j--;
        }
        
        const [l, r, c] = coins[j];
        let excess = Math.max(0, r - end) * c;
        
        maxC = Math.max(maxC, sum - excess);
    }

    return maxC;
};