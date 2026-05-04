const inventoryData = require("../model/inventoryData");

exports.addProduct = (req, res) => {
    const { name, category, quantity } = req.body;
    const newProduct = {
        id: inventoryData.length + 1,
        name,
        category,
        quantity,
    };
    inventoryData.push(newProduct);
    res.status(201).json({ message: "Product added successfully...", data: newProduct })
}


exports.updateProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const { name, category, quantity } = req.body;

    const index = inventoryData.findIndex((c) => c.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Product Not Found" });
    }

    inventoryData[index] = { id, name, category, quantity }
    res.status(200).json({ "message": "Product Updated Successfully...", data: inventoryData[index] });

}


exports.deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const index = inventoryData.findIndex((c) => c.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Product Not Found" });
    }
    inventoryData.splice(index, 1);
    res.status(200).json({
        message: "Product Deleted Successfully..."
    });
}


exports.getAllProducts = (req, res) => {
    const { category, minQty, maxQty, name } = req.query;

    let items = [...inventoryData];

    if (category) {
        items = items.filter(item =>
            item.category.toLowerCase() === category.toLowerCase()
        );
    }

    if (minQty) {
        items = items.filter(item =>
            item.quantity >= Number(minQty)
        );
    }

    if (maxQty) {
        items = items.filter(item =>
            item.quantity <= Number(maxQty)
        );
    }

    if (name) {
        items = items.filter(item =>
            item.name.toLowerCase().includes(name.toLowerCase())
        );
    }


    res.status(200).json({
        success: true,
        count: items.length,
        data: items
    });
}


exports.getProductById = (req, res) => {
    const id = parseInt(req.params.id);
    const item = inventoryData.find(c => c.id === id)
    if (!item) {
        return res.status(404).json({ message: "Product Not Found" });
    }

    res.status(200).json(item);
}
