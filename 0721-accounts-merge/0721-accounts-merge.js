/**
 * @param {string[][]} accounts
 * @return {string[][]}
 */
// var accountsMerge = function(accounts) {
//     const emailToId = new Map();
//     const emailToName = new Map();
//     const emails = [];

//     for (const acc of accounts) {
//         const name = acc[0];

//         for (let i = 1; i < acc.length; i++) {
//             const email = acc[i];

//             if (!emailToId.has(email)) {
//                 emailToId.set(email, emails.length);
//                 emails.push(email);
//                 emailToName.set(email, name);
//             }
//         }
//     }

//     const parent = Array.from({ length: emails.length}, (_, i) => i);

//     for (const acc of accounts) {
//         const firstId = emailToId.get(account[1]);

//         for ()
//     }
    
// };
var accountsMerge = function(accounts) { // Time: O(Elog(E)), Space: O(E)
    const emailToName = new Map();
    const graph = new Map();

    for (let account of accounts) {
        const name = account[0];
        const firstMail = account[1];

        for (let i = 1; i < account.length; i++) {
            const mail = account[i];
            emailToName.set(mail, name);

            if (!graph.has(mail)) graph.set(mail, []);

            if (i > 1) {
                graph.get(mail).push(firstMail);
                graph.get(firstMail).push(mail);
            }
        }
    }

    const res = [];
    const visited = new Set();

    for (let start of graph.keys()) {
        const stack = [start];
        const name = emailToName.get(start);
        const component = [];

        if (visited.has(start)) continue;
        visited.add(start);

        while (stack.length) {
            const curr = stack.pop();

            component.push(curr);

            for (let next of graph.get(curr)) {
                if (!visited.has(next)) {
                    visited.add(next);
                    stack.push(next);
                }
            }
        }

        component.sort();
        res.push([name, ...component]);
    }

    return res;
};
