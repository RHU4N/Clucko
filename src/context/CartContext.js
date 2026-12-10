import { createContext, useState } from "react"

export const CartContext = createContext(null)

// mesma configuração = mesmo id (a ordem em que os adicionais foram marcados não importa)
const createItemId = ({ productId, spiceLevel, selectedExtras, sodaId, extraSodaId }) =>
    [productId, spiceLevel, [...selectedExtras].sort().join("+"), sodaId, extraSodaId].join("|")

// Carrinho compartilhado entre as telas (fica só na memória, some ao fechar o app)
export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([])
    const [lastOrder, setLastOrder] = useState(null) // pedido acompanhado na aba Pedidos

    const addItem = (newItem) => {
        const id = createItemId(newItem)

        setCartItems((current) => {
            if (current.some((item) => item.id === id)) {
                return current.map((item) =>
                    item.id === id ? { ...item, quantity: item.quantity + newItem.quantity } : item
                )
            }
            return [...current, { ...newItem, id }]
        })
    }

    const removeItem = (id) => {
        setCartItems((current) => current.filter((item) => item.id !== id))
    }

    const changeQuantity = (id, amount) => {
        setCartItems((current) =>
            current.map((item) =>
                item.id === id ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item
            )
        )
    }

    const increaseQuantity = (id) => changeQuantity(id, 1)
    const decreaseQuantity = (id) => changeQuantity(id, -1)

    // guarda o pedido finalizado e esvazia o carrinho
    const finishOrder = (order) => {
        setLastOrder(order)
        setCartItems([])
    }

    return (
        <CartContext.Provider
            value={{
                cartItems,
                lastOrder,
                addItem,
                removeItem,
                increaseQuantity,
                decreaseQuantity,
                finishOrder,
            }}
        >
            {children}
        </CartContext.Provider>
    )
}
