/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
var reorderList = function(head) { // Time: O(n), Space: O(1)
    const dummy = new ListNode(null, head)

    // find center
    let slow = dummy;
    let fast = dummy;

    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }

    // reverse second half
    let prev = null;
    let curr = slow.next;
    slow.next = null;

    while (curr) {
        let next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }

    let left = head;
    let right = prev;

    // merge both halves
    while (left && right) {
        let nextL = left.next;
        let nextR = right.next;

        left.next = right;
        right.next = nextL;

        left = nextL;
        right = nextR;
    }
};