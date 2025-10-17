import { Node } from "./Node.js";

export const Tree = (arr) => {
    let root = null;

    
    const topDownBST = (arr, left, right) => {
        if(left > right) return null;

        const mid = Math.ceil((left + right) / 2)

        return Node(arr[mid], topDownBST(arr, left, mid - 1), topDownBST(arr, mid + 1, right))
    }

    const buildTree = (buildTreeArr) => {
        // sort arr by ascending & remove duplicates
        buildTreeArr.sort((a, b) => a - b);
        const uniquelySortedArr = [...new Set(buildTreeArr)];

        root = topDownBST(uniquelySortedArr, 0, uniquelySortedArr.length - 1);
        return root;
    }

    // My Initial Implementation
    const insertNode = (value) => {
        let currNode = root;
        let isDone = false;
        
        if (currNode == null) {
            root = Node(value)
        }
        
        while(currNode != null & !isDone) {
            if(value == currNode.data) break; // discontinue when duplicate node value exist

            if(value < currNode.data) {
                if(currNode.left == null) {
                    currNode.left = Node(value)
                    isDone = true
                }
                
                currNode = currNode.left;

            } else if(value > currNode.data) {
    
                if(currNode.right == null) {
                    currNode.right = Node(value)
                    isDone = true
                }
                
                currNode = currNode.right;
            
            } 
        }
    }

    const _getParentOfSuccessor = (node) => {
        const curr = node;

        while(curr.left != null) {
            curr = curr.left
        }

        return curr;
    }

    const deleteNode = (value) => {
        let currNode = root;
        let prevNode;

        if (currNode.data == value && currNode.left == null && currNode.right == null) {
            root = null;
        }

        while (currNode != null) {
            if (currNode.data == value) {
                // CASE 1: When node is a leaf node
                if (currNode.left == null && currNode.right == null) {
                    if(currNode.data < prevNode.data) {
                        prevNode.left = null;
                    } else {
                        prevNode.right = null;
                    }

                // CASE 2: When node has only one child in the right side
                } else if ((currNode.left == null && currNode.right != null )) {
                    if(currNode.data < prevNode.data) {
                        prevNode.left = currNode.right
                    } else {
                        prevNode.right = currNode.right;
                    }

                // CASE 2: When node has only one child in the left side
                } else if ((currNode.right == null && currNode.left != null )) {
                    if(currNode.data < prevNode.data) {
                        prevNode.left = currNode.left

                    } else {
                        prevNode.right = currNode.left;
                    }

                // CASE 3: When node has both left and right child
                } else {
                    const parentOfSuccessor = _getParentOfSuccessor(currNode.right);
                    const successor = parentOfSuccessor.left;
                    
                    if(successor.right != null) {
                        parentOfSuccessor.left = successor.right;
                        successor.right = null;
                    }

                    successor.left = currNode.left;
                    successor.right = currNode.right;
                    
                    if (value < prevNode) {
                        prevNode.left = successor;
                    } else {
                        prevNode.right = successor;
                    }

                    currNode.left = null;
                    currNode.right = null;
                }
            } 

            if (value < currNode.data) {
                prevNode = currNode;
                currNode = currNode.left;
                
            } else if(value > currNode.data) {
                prevNode = currNode;
                currNode = currNode.right;
            } 
            
        }
    }

    const find = (value) => {
        let currNode = root;
        
        if(!currNode) return null;

        while(currNode !== null) {
            if(value == currNode.data) return currNode;

            if(value < currNode.data) {
                currNode = currNode.left;

            } else if(value > currNode.data) {
                currNode = currNode.right;
            }
        }

        return null;
    }
 
    const levelOrderForEach_iterative = (callbackFn) => {
        if(typeof callbackFn !== 'function') throw new Error("Callback function is required!");
        if(root === null) return null;

        const queue = [root];
        let currNode;

        while (queue.length != 0) {
            currNode = queue.shift();
            callbackFn(currNode);

            if(currNode.left) queue.push(currNode.left);
            if(currNode.right) queue.push(currNode.right);
        }
    }

    const levelOrderForEach_recursive = (callbackFn, queue = []) => {
        if(typeof callbackFn !== 'function') throw new Error("Callback function is required!");
        if(queue.length === 0) return null;
        
        let currNode, subQueue = [];
        while (queue.length != 0) {
            currNode = queue.shift();
            callbackFn(currNode);

            if(currNode.left != null) subQueue.push(currNode.left);
            if(currNode.right != null) subQueue.push(currNode.right);
        }

        return levelOrderForEach_recursive(callbackFn, subQueue)
    }

    const _preOrderForEachRecursive = (callbackFn, node = null) => {
        if(typeof callbackFn !== 'function') throw new Error("Callback function is required!");
        if(node === null) return null;

        callbackFn(node);
        _preOrderForEachRecursive(callbackFn, node.left);
        _preOrderForEachRecursive(callbackFn, node.right);
    }
    
    const preOrderForEach = (callbackFn) => {
        return _preOrderForEachRecursive(callbackFn, root);
    }

    const _inOrderForEachRecursive = (callbackFn, node = null) => {
        if(typeof callbackFn !== 'function') throw new Error("Callback function is required!");
        if(node === null) return null;
        
        _inOrderForEachRecursive(callbackFn, node.left);
        callbackFn(node);
        _inOrderForEachRecursive(callbackFn, node.right);

        return null;
    }

    const inOrderForEach = (callbackFn) => {
        return _inOrderForEachRecursive(callbackFn, root);
    }

    const _postOrderForEachRecusrive = (callbackFn, node = null) => {
        if(typeof callbackFn !== 'function') throw new Error("Callback function is required!");
        if(node === null) return null;
        
        _postOrderForEachRecusrive(callbackFn, node.left);
        _postOrderForEachRecusrive(callbackFn, node.right);
        callbackFn(node);

        return null;
    }

    const postOrderForEach = (callbackFn) => {
        return _postOrderForEachRecusrive(callbackFn, root);
    }

    const findLongestPath = (node, h = 0) => {
        if(node == null) return 0

        let left = findLongestPath(node.left, h + 1)
        let leftComparison = (h >= left) ? h : left;

        let right = findLongestPath(node.right, h + 1)
        let rightComparison = (h >= right) ? h : right;
        
        return (leftComparison >= rightComparison) ? leftComparison : rightComparison;
    }

    const height = (value) => {
        if(value == null) return null;
        const givenNode = find(value);

        if(givenNode == null) return null;

        return findLongestPath(givenNode); // height default to 0
    }

    const depth = (value) => {
        let currNode = root;
        let depth = 0;
        
        if(!currNode) return null;

        while(currNode !== null) {
            if(value == currNode.data) return depth;

            if(value < currNode.data) {
                currNode = currNode.left;
            
            } else if(value > currNode.data) {
                currNode = currNode.right;
            }

            depth++;
        }

        return null;
    }
    

    const isBalanced = () => {
        const _isBalancedRecursive = (node) => {
            if(node == null) return 0;

            const left = _isBalancedRecursive(node.left)
            const right = _isBalancedRecursive(node.right)

            if(left == -1 || right == -1 || Math.abs(left - right) > 1) {
                return -1
            }

            return Math.max(left, right) + 1;

        };

        return (_isBalancedRecursive(root) == -1) ? false : true;
    }

    const rebalance = () => {
        const arrBalanced = [];
        inOrderForEach((node) => {
            arrBalanced.push(node.data);
        });

        buildTree(arrBalanced);
    }

    buildTree(arr);

    return {
        get root() { return root },
        insertNode,
        levelOrderForEach_iterative,
        levelOrderForEach_recursive,
        inOrderForEach,
        preOrderForEach,
        postOrderForEach,
        height,
        findLongestPath,
        depth,
        deleteNode,
        isBalanced,
        rebalance
    }
}
