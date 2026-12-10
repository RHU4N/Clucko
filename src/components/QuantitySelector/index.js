import { Pressable, Text, View } from "react-native"
import { Feather } from "@react-native-vector-icons/feather"
import { styles } from "./styles"
import { colors } from "../../themes/colors"

// Reutilizável (a CartScreen também vai usar): a quantidade fica em quem chama
export const QuantitySelector = ({ quantity, onDecrease, onIncrease }) => {
    const isMinimum = quantity <= 1

    return (
        <View style={styles.container}>
            <Pressable
                style={styles.btnMinus}
                onPress={onDecrease}
                disabled={isMinimum}
                accessibilityRole="button"
                accessibilityLabel="Diminuir quantidade"
            >
                <Feather name="minus" size={20} color={colors.colorDeepRose} />
            </Pressable>
            <Text style={styles.quantity}>{quantity}</Text>
            <Pressable
                style={styles.btnPlus}
                onPress={onIncrease}
                accessibilityRole="button"
                accessibilityLabel="Aumentar quantidade"
            >
                <Feather name="plus" size={20} color={colors.colorWhite} />
            </Pressable>
        </View>
    )
}
