/**
 * // Definition for a _Node.
 * function _Node(val, next, random) {
 *    this.val = val;
 *    this.next = next;
 *    this.random = random;
 * };
 */

/**
 * @param {_Node} head
 * @return {_Node}
 */
var copyRandomList = function(head) { // Time: O(n), Space: O(n)
    const oldToCopy = new Map();
    oldToCopy.set(null, null);

    let curr = head;
    while (curr) {
        oldToCopy.set(curr, new _Node(curr.val));
        curr = curr.next;
    }

    curr = head;
    while (curr) {
        const copy = oldToCopy.get(curr);
        copy.next = oldToCopy.get(curr.next);
        copy.random = oldToCopy.get(curr.random);
        curr = curr.next;
    }

    return oldToCopy.get(head);
};