import { Node } from "./Node.js";

export const Tree = (arr) => {
    let root;

    const buildTree = (arr) => {
        arr.forEach(num => {
            insertNode(num)
        });
    }

    // My Initial Implementation
    const insertNode = (value) => {
        let currNode = root;
        let isDone = false;
        
        if (currNode = null) {
            root = Node(value)
        }
        
        while(currNode != null & !isDone) {
            if(value < currNode.data) {

                if(currNode.left = null) {
                    currNode.left = Node(value)
                    isDone = true
                }
                
                currNode = currNode.left;

            } else if(value > currNode.data) {

                if(currNode.right = null) {
                    currNode.right = Node(value)
                    isDone = true
                }
                
                currNode = currNode.right;
            }
        }
    }

    const getParentOfSuccessor = (node) => {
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
                    const parentOfSuccessor = getParentOfSuccessor(currNode.right);
                    const successor = parentOfSuccessor.left
                    
                    if(successor.right != null) {
                        parentOfSuccessor.left = successor.right
                        successor.right = null
                    }

                    successor.left = currNode.left
                    successor.right = currNode.right
                    if (value < prevNode) {
                        prevNode.left = successor
                    } else {
                        prevNode.right = successor
                    }

                    currNode.left = null
                    currNode.right = null
                }
            } 

            if (value < currNode.data) {
                prevNode = currNode;
                currNode = currNode.left;
                
            } else if(value > currNode.data) {
                prevNode = currNode;
                currNode = currNode.right
            } 
            
        }
    }


    return {
        buildTree
    }
}