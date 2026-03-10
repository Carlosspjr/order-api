const Order = require("../models/Order");

exports.getOrders = async (req, res) => {

  const orders = await Order.find();

  res.json(orders);

};

exports.createOrder = async (req, res) => {

  try {

    const body = req.body;

    const orderId = body.numeroPedido.split("-")[0];

    const mappedOrder = {

      orderId: orderId,
      value: body.valorTotal,
      creationDate: body.dataCriacao,

      items: body.items.map(item => ({

        productId: Number(item.idItem),
        quantity: item.quantidadeItem,
        price: item.valorItem

      }))

    };

    const order = new Order(mappedOrder);

    await order.save();

    res.status(201).json(order);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};