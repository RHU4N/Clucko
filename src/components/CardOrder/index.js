import { Image, Text, useWindowDimensions, View } from "react-native"
import { styles } from "./style"
import { QuantitySelector } from "../QuantitySelector"
import { formatPrice, products } from "../../data/products"
import { sides, sodas } from "../../data/sides"
import { calculateItemTotal } from "../../data/pricing"

const spiceLabels = { mild: "Picância suave", hot: "Picância forte" }

// textos das escolhas feitas na ProductDetails (picância média é o padrão e não aparece)
const describeChoices = ({ spiceLevel, selectedExtras, sodaId, extraSodaId }) => {
    const sodaTitle = (id) => sodas.find((soda) => soda.id === id)?.title

    const choices = [spiceLabels[spiceLevel], sodaTitle(sodaId)].filter(Boolean)

    const extras = sides
        .filter((side) => selectedExtras.includes(side.id))
        .map((side) =>
            side.id === "extraSoda" && extraSodaId ? `${side.title} (${sodaTitle(extraSodaId)})` : side.title
        )

    return [choices.join(" · "), extras.length > 0 ? `+ ${extras.join(", ")}` : ""].filter(Boolean)
}

// Card de um item do carrinho
export const CardOrder = ({ order, onIncrease, onDecrease }) => {
    const { width } = useWindowDimensions()
    const product = products.find((item) => item.id === order.productId)

    // em telas menores a foto e o seletor diminuem para o preço caber ao lado
    const small = width < 400

    return (
        <View style={styles.card}>
            <View style={[styles.photoBox, small && styles.photoBoxSmall, { backgroundColor: product.cardColor }]}>
                <Image
                    source={product.image}
                    style={[styles.photo, small && styles.photoSmall]}
                    resizeMode="contain"
                />
            </View>
            <View style={styles.info}>
                <Text style={styles.title}>{product.title}</Text>
                <Text style={styles.description}>{product.description}</Text>
                {describeChoices(order).map((line) => (
                    <Text key={line} style={styles.choices}>{line}</Text>
                ))}
                <View style={styles.footer}>
                    <Text style={styles.price}>{formatPrice(calculateItemTotal(order) / 100)}</Text>
                    <QuantitySelector
                        compact
                        narrow={width < 380}
                        allowRemove
                        quantity={order.quantity}
                        onDecrease={onDecrease}
                        onIncrease={onIncrease}
                    />
                </View>
            </View>
        </View>
    )
}
