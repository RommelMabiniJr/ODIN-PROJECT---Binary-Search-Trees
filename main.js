import { Tree } from "./modules/Tree.js";
import { bstTraversalPrinter, prettyPrint, randomArr } from "./utils/generalUtils.js";

// Testing the Binary Search Tree Solution
// 1. Creating a binary search tree from a random array with given parameter ans is less than 100
// const sampleArray = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]
const testTree = Tree(randomArr(10));
prettyPrint(testTree.root)

// 2. Confirming if the tree is balanced
console.log(`Is the tree balanced: ${testTree.isBalanced()}`);

// 3. Print out all elements in level, pre, post, and inorder
bstTraversalPrinter("Level Order", testTree.levelOrderForEach_iterative); // 3.1 Level order print
bstTraversalPrinter("Pre Order", testTree.preOrderForEach); // 3.2 Pre order print
bstTraversalPrinter("Post Order", testTree.postOrderForEach); // 3.3 Post order print
bstTraversalPrinter("Inorder", testTree.inOrderForEach); // 3.4 In order print

// 4. Unbalance the tree by adding several numbers > 100.
testTree.insertNode(187);
testTree.insertNode(435);
testTree.insertNode(677);
testTree.insertNode(322);

// 5. Confirm that the tree is unbalanced by calling isBalanced.
prettyPrint(testTree.root);
console.log(`Is the tree balanced: ${testTree.isBalanced()}`);

// 6. Balance the tree by calling rebalance.
testTree.rebalance();

// 7. Confirm that the tree is balanced by calling isBalanced.
console.log(`Is the tree balanced: ${testTree.isBalanced()}`);
prettyPrint(testTree.root);


// 8. Print out all elements in level, pre, post, and in order.
bstTraversalPrinter("Level Order", testTree.levelOrderForEach_iterative); 
bstTraversalPrinter("Pre Order", testTree.preOrderForEach);
bstTraversalPrinter("Post Order", testTree.postOrderForEach); 
bstTraversalPrinter("Inorder", testTree.inOrderForEach); 

