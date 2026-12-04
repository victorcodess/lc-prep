
var TimeMap = function() {
    this.map = new Map();
};

/** 
 * @param {string} key 
 * @param {string} value 
 * @param {number} timestamp
 * @return {void}
 */
TimeMap.prototype.set = function(key, value, timestamp) {
    if (!this.map.has(key)) {
        this.map.set(key, []);
    }
    
    const stamps = this.map.get(key);
    stamps.push([value, timestamp]);
    
};

/** 
 * @param {string} key 
 * @param {number} timestamp
 * @return {string}
 */
TimeMap.prototype.get = function(key, timestamp) {
    const stamps = this.map.get(key);

    if (!stamps || !stamps.length) return "";

    let l = 0;
    let r = stamps.length - 1;
    let ans = -1;

    while (l <= r) {
        const mid = Math.floor((l + r) / 2);

        if (stamps[mid][1] <= timestamp) {
            ans = mid;
            l = mid + 1;
        } else {
            r = mid - 1;
        }
    }

    return ans >= 0 ? stamps[ans][0] : "";
};

/** 
 * Your TimeMap object will be instantiated and called as such:
 * var obj = new TimeMap()
 * obj.set(key,value,timestamp)
 * var param_2 = obj.get(key,timestamp)
 */