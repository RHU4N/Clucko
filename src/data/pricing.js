// Cálculo de preço usado pela ProductDetails e pelo carrinho
import { products } from "./products"
import { sides } from "./sides"

// regra demonstrativa: frete grátis (em centavos)
export const DELIVERY_FEE_IN_CENTS = 0

// Valor de uma linha do pedido em centavos inteiros (sem erro de número decimal).
// Os adicionais são cobrados por unidade do combo.
export const calculateItemTotal = ({ productId, quantity, selectedExtras }) => {
    const product = products.find((item) => item.id === productId)
    if (!product) return 0

    const extrasInCents = sides
        .filter((side) => selectedExtras.includes(side.id))
        .reduce((sum, side) => sum + Math.round(side.price * 100), 0)

    return (Math.round(product.price * 100) + extrasInCents) * quantity
}
