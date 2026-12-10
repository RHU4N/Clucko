// Pedido demonstrativo (os pedidos do carrinho chegam à MapsScreen pela rota)

// na ordem em que aparecem no indicador de progresso
export const orderStatuses = [
    { id: "confirmed", title: "Confirmado", message: "Seu pedido foi confirmado!" },
    { id: "preparing", title: "Preparando", message: "Estamos preparando seu pedido!" },
    { id: "onTheWay", title: "A caminho", message: "Seu pedido está a caminho!" },
    { id: "delivered", title: "Entregue", message: "Seu pedido foi entregue!" },
];

export const orders = [
    {
        id: 1,
        status: "onTheWay",
        estimatedSeconds: 868, // 14:28
        items: [{ productId: 3, quantity: 1 }], // ids de products.js
    },
];
