class DoublyNode {
    constructor(key, val) {
        this.key = key;
        this.val = val;
        this.next = null;
        this.prev = null;
    }
}

/**
 * @param {number} capacity
 */
var LRUCache = function(capacity) {
    this.map = new Map();
    this.limit = capacity;
    this.left = new DoublyNode(null, null);
    this.right = new DoublyNode(null, null);
    this.left.next = this.right;
    this.right.prev = this.left;
};

/** 
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {
    if (this.map.has(key)) {
        const curr = this.map.get(key);
        this.remove(curr);
        this.toFront(curr);

        return curr.val;
    } else {
        return -1;
    }
};

/** 
 * @param {number} key 
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {
    if (!this.map.has(key)) {
        const node = new DoublyNode(key, value);

        if (this.map.size === this.limit) {
            const lru = this.left.next;

            this.remove(lru);
            this.map.delete(lru.key);
        }

        this.toFront(node);

        this.map.set(key, node);
    } else {
        const curr = this.map.get(key);
        curr.val = value;

        this.remove(curr);
        this.toFront(curr);

        this.map.set(key, curr);
    }
};


LRUCache.prototype.toFront = function(node) {
    let prev = this.right.prev;
    prev.next = node;
    this.right.prev = node;

    node.next = this.right;
    node.prev = prev;
}

LRUCache.prototype.remove = function(node) {
    let next = node.next;
    let prev = node.prev;
    prev.next = next;
    next.prev = prev;

    node.next = null;
    node.prev = null;
}
/** 
 * Your LRUCache object will be instantiated and called as such:
 * var obj = new LRUCache(capacity)
 * var param_1 = obj.get(key)
 * obj.put(key,value)
 */