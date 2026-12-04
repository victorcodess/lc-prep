/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {number[][]}
 */
var pathSum = function(root, targetSum) { // Time: O(n^2), Space: O(h)
    const res = [];
    const path = [];

    function backtrack(node, targetSum) {
        if (node === null) return;

        path.push(node.val);
        targetSum -= node.val;

        if (node.left === null && node.right === null && targetSum === 0) {
            res.push(path.slice());
        } else {
            backtrack(node.left, targetSum);
            backtrack(node.right, targetSum);
        }

        path.pop();
    }

    backtrack(root, targetSum);
    return res;
};