import { Image, Pressable, Text, View } from "react-native"
import { Feather } from "@react-native-vector-icons/feather"
import { styles } from "./styles"
import { colors } from "../../themes/colors"
import { formatPrice } from "../../data/products"

// Card do cardápio (duas colunas)
export const MenuCard = ({ image, title, description, price, onPress, onAddPress, style }) => {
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
                    <Pressable
                        style={styles.btnAdd}
                        onPress={onAddPress}
                        hitSlop={6}
                        accessibilityRole="button"
                        accessibilityLabel={`Adicionar ${title}`}
                    >
                        {/* Pega um icon ai po */}
                        <Feather name="plus" size={22} color={colors.colorWhite} />
                    </Pressable>
                </View>
            </View>
        </Pressable>
    )
}
