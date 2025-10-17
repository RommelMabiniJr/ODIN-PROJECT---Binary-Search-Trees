export const prettyPrint = (node, prefix = '', isLeft = true) => {

  // console.log(node)
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

export const randomArr = (numOfItems) => {
  if (numOfItems > 100) throw new Error("items must be less than 100");

  let arr = [];

  for (let i = 0; i < numOfItems - 1; i++) {
    arr.push(
      Math.floor(Math.random() * 100)
    );
  }

  return arr;
}

export const bstTraversalPrinter = (nameOfTraversal, treeMethodTraversalFn) => {
  let traversalArray = [];
  treeMethodTraversalFn((node) => traversalArray.push(node.data));
  console.log(`${nameOfTraversal} => ${traversalArray.join(", ")}`);
}