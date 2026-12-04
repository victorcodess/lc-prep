
var Trie = function() {
    this.children = new Map();
    this.endOfWord = false;
};

/** 
 * @param {string} word
 * @return {void}
 */
Trie.prototype.insert = function(word) {
    let curr = this;

    for (let ch of word) {
        if (!curr.children.has(ch)) {
            curr.children.set(ch, new Trie());
        }

        curr = curr.children.get(ch);
    }

    curr.endOfWord = true;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
Trie.prototype.search = function(word) {
    let curr = this;

    for (let ch of word) {
        if (!curr.children.has(ch)) return false;

        curr = curr.children.get(ch);
    }

    return curr.endOfWord;
};

/** 
 * @param {string} prefix
 * @return {boolean}
 */
Trie.prototype.startsWith = function(prefix) {
    let curr = this;

    for (let ch of prefix) {
        if (!curr.children.has(ch)) return false;

        curr = curr.children.get(ch);
    }

    return true;
};

/** 
 * Your Trie object will be instantiated and called as such:
 * var obj = new Trie()
 * obj.insert(word)
 * var param_2 = obj.search(word)
 * var param_3 = obj.startsWith(prefix)
 */