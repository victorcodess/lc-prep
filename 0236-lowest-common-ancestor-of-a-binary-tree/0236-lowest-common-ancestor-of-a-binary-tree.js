/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
/**
 * @param {TreeNode} root
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function(root, p, q) { // Time: O(n), Space: O(h)
    function dfs(root) {
        if (root === null) return null;
        if (root === p || root === q) return root;

        const left = dfs(root.left);
        const right = dfs(root.right);

        if (left && right) return root;
        if (left) return left;
        if (right) return right;
    }

    return dfs(root);
};