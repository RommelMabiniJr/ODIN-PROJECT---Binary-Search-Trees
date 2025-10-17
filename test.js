import { Tree } from "./modules/Tree.js"; 
import { Node } from "./modules/Node.js"
import { prettyPrint } from "./utils/generalUtils.js";

const arr = [7, 1, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
const test = Tree(arr);
// prettyPrint(test.root);

const callbackTestFn = (node) => {
    console.log(`| ${node.data} `);
}
// test.levelOrderForEach_iterative((node) => {
//     console.log(`| ${node.data} `);
// })
// test.levelOrderForEach_recursive((node) => {
//     console.log(`| ${node.data} `);
// }, [test.root]);

// test.inOrderForEach(callbackTestFn, test.root);
// test.preOrderForEach(callbackTestFn, test.root);
// test.postOrderForEach(callbackTestFn, test.root);
// console.log(test.findLongestPath(test.root));
// console.log(test.height(23));
// console.log(test.depth(5));
// const unbalancedTree = Node(6, Node(4,Node(1,Node(0.7),Node(0.5)),Node(5)), Node(8))
// console.log(test.isBalanced(unbalancedTree));
// console.log(test.isBalanced(test.root));

const balancedNode = Node(0, Node(1, Node(3, Node(5)), Node(4)), Node(2))

prettyPrint(balancedNode);

console.log(test._isBalancedRecursive(balancedNode));
console.log(test.isBalanced(balancedNode));