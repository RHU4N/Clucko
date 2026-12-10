import { Image, Text, View } from "react-native"
import { styles } from "./styles"
import { BtnPrimary } from "../BtnPrimary"
import { formatPrice } from "../../data/products"

// Card do carrossel principal
// offer: cores e posições (data/offers.js) | rotate: inclinação atual do card
export const ProductionCard = ({ image, title, description, price, offer, rotate, onPress }) => {
    const { featured, compactTitle } = offer

    return (
        <View
            style={[
                styles.card,
                featured && styles.cardFeatured,
                { backgroundColor: offer.backgroundColor, transform: [{ rotate: `${rotate}deg` }] },
            ]}
        >
            <View
                style={[
                    styles.circle,
                    featured && styles.circleFeatured,
                    { backgroundColor: offer.circleColor, opacity: offer.circleOpacity },
                ]}
            />
            {/* gira ao contrário do card para a foto continuar reta */}
            <Image
                source={image}
                style={[styles.image, offer.image, { transform: [{ rotate: `${-rotate}deg` }] }]}
                resizeMode="contain"
            />
            <View>
                <Text style={[styles.label, featured && styles.labelFeatured]}>{description}</Text>
                <Text
                    style={[
                        styles.title,
                        compactTitle && styles.titleCompact,
                        featured && styles.titleFeatured,
                    ]}
                >
                    {title}
                </Text>
            </View>
            <Text style={[styles.price, featured && styles.priceFeatured]}>{formatPrice(price)}</Text>
            <BtnPrimary
                title="Pedir agora"
                onPress={onPress}
                style={[styles.button, featured && styles.buttonFeatured]}
                textStyle={[styles.buttonText, featured && styles.buttonTextFeatured]}
            />
        </View>
    )
}
