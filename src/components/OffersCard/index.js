import { Image, Pressable, Text, View } from "react-native"
import { styles } from "./styles"
import { BtnCardOffer } from "../btnCardOffer"
import { formatPrice } from "../../data/products"

// Card das ofertas rápidas
export const OffersCard = ({ image, title, description, price, onPress, style }) => {
    return (
        <Pressable style={[styles.card, style]} onPress={onPress}>
            <View style={styles.photoBox}>
                <Image source={image} style={styles.photo} resizeMode="contain" />
            </View>
            <View style={styles.info}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>
                <View style={styles.footer}>
                    <Text style={styles.price}>{formatPrice(price)}</Text>
                    <BtnCardOffer title="Pedir" onPress={onPress} />
                </View>
            </View>
        </Pressable>
    )
}
