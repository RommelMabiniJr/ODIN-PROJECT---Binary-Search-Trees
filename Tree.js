import { Node } from "./Node.js";

const Tree = (root) => {
    const buildTree = (arr) => {
        
    }

    // My Initial Implementation
    const insertNode = (value) => {
        let currNode = root;
        let isDone = false;
        
        if (currNode = null) {
            root = Node(value)
        }
        
        while(currNode.data != null & !isDone) {
            if(value <= currNode.data) {

                if(currNode.left = null) {
                    currNode.left = Node(value)
                    isDone = true
                }
                
                currNode = currNode.left

            } else if(value > currNode.data) {

                if(currNode.right = null) {
                    currNode.right = Node(value)
                    isDone = true
                }
                
                currNode = currNode.right
            }
        }
    }

    const deleteNode = (value) => {

    }
}