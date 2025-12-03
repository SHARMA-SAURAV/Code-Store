// src/utils/treeTraversalUtils.js

class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

// Helper function to get Preorder traversal from a finished tree
function getPreorderFromTree(root, result = []) {
    if (!root) return;
    result.push(root.val);
    getPreorderFromTree(root.left, result);
    getPreorderFromTree(root.right, result);
    return result.join('');
}

// Helper function to get Postorder traversal from a finished tree
function getPostorderFromTree(root, result = []) {
    if (!root) return;
    getPostorderFromTree(root.left, result);
    getPostorderFromTree(root.right, result);
    result.push(root.val);
    return result.join('');
}

// =========================================================
// BUILD TREE FROM PREORDER AND INORDER
// =========================================================
function buildTreeFromPreAndIn(preorder, inorder) {
    if (!preorder.length || !inorder.length) {
        return null;
    }
    const rootVal = preorder[0];
    const root = new TreeNode(rootVal);
    const rootIndex = inorder.indexOf(rootVal);

    if (rootIndex === -1) throw new Error("Invalid traversals: Root value not found in Inorder.");

    const leftInorder = inorder.slice(0, rootIndex);
    const rightInorder = inorder.slice(rootIndex + 1);
    const leftPreorder = preorder.slice(1, 1 + leftInorder.length);
    const rightPreorder = preorder.slice(1 + leftInorder.length);

    root.left = buildTreeFromPreAndIn(leftPreorder, leftInorder);
    root.right = buildTreeFromPreAndIn(rightPreorder, rightInorder);
    return root;
}


function buildFullTreeFromPreAndPost(preorder, postorder) {
    if (!preorder.length || !postorder.length) {
        return null;
    }

    // Root is the first element of preorder
    const rootVal = preorder[0];
    const root = new TreeNode(rootVal);

    // If only one element remains, it's a leaf node
    if (preorder.length === 1) {
        return root;
    }

    // The root of the left subtree is the second element of preorder
    const leftRootVal = preorder[1];
    
    // Find the index of the left subtree's root in the postorder array
    const leftRootIndexInPost = postorder.indexOf(leftRootVal);

    if (leftRootIndexInPost === -1) throw new Error("Invalid traversals for a full binary tree structure.");

    // Determine the size of the left subtree
    const leftSubtreeSize = leftRootIndexInPost + 1;

    // Slice the arrays for the left and right subtrees
    const leftPreorder = preorder.slice(1, 1 + leftSubtreeSize);
    const rightPreorder = preorder.slice(1 + leftSubtreeSize);
    
    const leftPostorder = postorder.slice(0, leftSubtreeSize);
    const rightPostorder = postorder.slice(leftSubtreeSize, postorder.length - 1); // Exclude the main root

    // Recursively build the left and right subtrees
    root.left = buildFullTreeFromPreAndPost(leftPreorder, leftPostorder);
    root.right = buildFullTreeFromPreAndPost(rightPreorder, rightPostorder);

    return root;
}

// =========================================================
// BUILD TREE FROM POSTORDER AND INORDER
// =========================================================
function buildTreeFromPostAndIn(postorder, inorder) {
    if (!postorder.length || !inorder.length) {
        return null;
    }
    // Last element in postorder is the root
    const rootVal = postorder[postorder.length - 1];
    const root = new TreeNode(rootVal);
    const rootIndex = inorder.indexOf(rootVal);

    if (rootIndex === -1) throw new Error("Invalid traversals: Root value not found in Inorder.");

    // Slice inorder into left/right parts
    const leftInorder = inorder.slice(0, rootIndex);
    const rightInorder = inorder.slice(rootIndex + 1);

    // Slice postorder into left/right parts based on the size of inorder parts
    const leftPostorder = postorder.slice(0, leftInorder.length);
    const rightPostorder = postorder.slice(leftInorder.length, postorder.length - 1);

    // Recursively build right first, then left (order of slicing matters)
    root.left = buildTreeFromPostAndIn(leftPostorder, leftInorder);
    root.right = buildTreeFromPostAndIn(rightPostorder, rightInorder);
    return root;
}


// --- Exported Conversion Functions ---

// 1. (Provided before) Get Postorder from Inorder + Preorder
export const inPreToPost = (inorderStr, preorderStr) => {
    const inorder = inorderStr.replace(/\s/g, '').split('');
    const preorder = preorderStr.replace(/\s/g, '').split('');
    const root = buildTreeFromPreAndIn(preorder, inorder);
    return getPostorderFromTree(root);
};

// 2. New: Get Preorder from Inorder + Postorder (inPost to preorder)
export const inPostToPre = (inorderStr, postorderStr) => {
    const inorder = inorderStr.replace(/\s/g, '').split('');
    const postorder = postorderStr.replace(/\s/g, '').split('');
    const root = buildTreeFromPostAndIn(postorder, inorder);
    return getPreorderFromTree(root);
};


export const prePostToIn = (preorderStr, postorderStr) => {
    const preorder = preorderStr.replace(/\s/g, '').split('');
    const postorder = postorderStr.replace(/\s/g, '').split('');
    
    // Check if lengths match (basic validation)
    if (preorder.length !== postorder.length) {
        throw new Error("Traversal lengths do not match.");
    }
    
    // This function assumes a FULL binary tree structure.
    const root = buildFullTreeFromPreAndPost(preorder, postorder);
    
    // Use the existing helper to get the Inorder traversal
    return getInorderFromTree(root); 
    // Note: I renamed getPreorderFromTree/getPostorderFromTree to be generic get[Order]FromTree 
    // internally in the utility file in the previous step. Ensure that change is present.
};
