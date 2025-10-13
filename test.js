import { Tree } from "./modules/Tree.js";
import { bstTraversalPrinter, prettyPrint, randomArr } from "./utils/generalUtils.js";

// Testing the Binary Search Tree Solution
// 1. Creating a binary search tree from a random array with given parameter
const testTree = Tree(randomArr(10));
prettyPrint(testTree.root)

// 2. Confirming if the tree is balanced
console.log(`Is the tree balanced: ${testTree.isBalanced()}`);

// 3. Print out all elements in level, pre, post, and inorder
bstTraversalPrinter("Level Order", testTree.levelOrderForEach_iterative); // 3.1 Level order print
bstTraversalPrinter("Pre Order", testTree.preOrderForEach); // 3.2 Pre order print
bstTraversalPrinter("Post Order", testTree.postOrderForEach); // 3.3 Post order print
bstTraversalPrinter("Inorder", testTree.inOrderForEach); // 3.4 In order print
