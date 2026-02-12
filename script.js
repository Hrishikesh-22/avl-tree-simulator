class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

let root = null;

function getHeight(node) {
    return node ? node.height : 0;
}

function getBalance(node) {
    return node ? getHeight(node.left) - getHeight(node.right) : 0;
}

function rightRotate(y) {
    let x = y.left;
    let T2 = x.right;

    x.right = y;
    y.left = T2;

    y.height = 1 + Math.max(getHeight(y.left), getHeight(y.right));
    x.height = 1 + Math.max(getHeight(x.left), getHeight(x.right));

    return x;
}

function leftRotate(x) {
    let y = x.right;
    let T2 = y.left;

    y.left = x;
    x.right = T2;

    x.height = 1 + Math.max(getHeight(x.left), getHeight(x.right));
    y.height = 1 + Math.max(getHeight(y.left), getHeight(y.right));

    return y;
}

function insert(node, value) {
    if (!node) return new Node(value);

    if (value < node.value)
        node.left = insert(node.left, value);
    else if (value > node.value)
        node.right = insert(node.right, value);
    else
        return node;

    node.height = 1 + Math.max(getHeight(node.left), getHeight(node.right));

    let balance = getBalance(node);

    // LL
    if (balance > 1 && value < node.left.value)
        return rightRotate(node);

    // RR
    if (balance < -1 && value > node.right.value)
        return leftRotate(node);

    // LR
    if (balance > 1 && value > node.left.value) {
        node.left = leftRotate(node.left);
        return rightRotate(node);
    }

    // RL
    if (balance < -1 && value < node.right.value) {
        node.right = rightRotate(node.right);
        return leftRotate(node);
    }

    return node;
}

function deleteNode(root, value) {
    if (!root) return root;

    if (value < root.value)
        root.left = deleteNode(root.left, value);
    else if (value > root.value)
        root.right = deleteNode(root.right, value);
    else {
        if (!root.left || !root.right) {
            root = root.left || root.right;
        } else {
            let temp = minValueNode(root.right);
            root.value = temp.value;
            root.right = deleteNode(root.right, temp.value);
        }
    }

    if (!root) return root;

    root.height = 1 + Math.max(getHeight(root.left), getHeight(root.right));
    let balance = getBalance(root);

    if (balance > 1 && getBalance(root.left) >= 0)
        return rightRotate(root);

    if (balance > 1 && getBalance(root.left) < 0) {
        root.left = leftRotate(root.left);
        return rightRotate(root);
    }

    if (balance < -1 && getBalance(root.right) <= 0)
        return leftRotate(root);

    if (balance < -1 && getBalance(root.right) > 0) {
        root.right = rightRotate(root.right);
        return leftRotate(root);
    }

    return root;
}

function minValueNode(node) {
    let current = node;
    while (current.left)
        current = current.left;
    return current;
}

function insertValue() {
    let value = parseInt(document.getElementById("valueInput").value);
    if (!isNaN(value)) {
        root = insert(root, value);
        renderTree();
    }
}

function deleteValue() {
    let value = parseInt(document.getElementById("valueInput").value);
    if (!isNaN(value)) {
        root = deleteNode(root, value);
        renderTree();
    }
}

function resetTree() {
    root = null;
    renderTree();
}

function renderTree() {
    const container = document.getElementById("treeContainer");
    container.innerHTML = "";
    if (root) drawNode(root, container);
}

function drawNode(node, container) {
    if (!node) return;

    const div = document.createElement("div");
    div.className = "node";
    div.innerText = node.value;

    const wrapper = document.createElement("div");
    wrapper.appendChild(div);

    const children = document.createElement("div");
    children.style.display = "flex";
    children.style.justifyContent = "center";

    if (node.left) drawNode(node.left, children);
    if (node.right) drawNode(node.right, children);

    wrapper.appendChild(children);
    container.appendChild(wrapper);
}
