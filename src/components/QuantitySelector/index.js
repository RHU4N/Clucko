import { Pressable, Text, View } from "react-native"
import { Feather } from "@react-native-vector-icons/feather"
import { styles } from "./styles"
import { colors } from "../../themes/colors"

// Reutilizável (a CartScreen também vai usar): a quantidade fica em quem chama
// compact: versão menor do carrinho (narrow: telas estreitas)
// allowRemove: deixa tocar no menos com 1 (quem chama decide remover)
export const QuantitySelector = ({ quantity, onDecrease, onIncrease, compact, narrow, allowRemove }) => {
    const isMinimum = quantity <= 1 && !allowRemove
    const iconSize = compact ? 16 : 20

    return (
        <View style={[styles.container, compact && styles.containerCompact, narrow && styles.containerNarrow]}>
            <Pressable
                style={[styles.btnMinus, compact && styles.btnCompact]}
                hitSlop={compact ? 6 : undefined}
                onPress={onDecrease}
                disabled={isMinimum}
                accessibilityRole="button"
                accessibilityLabel="Diminuir quantidade"
            >
                <Feather name="minus" size={iconSize} color={colors.colorDeepRose} />
            </Pressable>
            <Text style={[styles.quantity, compact && styles.quantityCompact]}>{quantity}</Text>
            <Pressable
                style={[styles.btnPlus, compact && styles.btnCompact]}
                hitSlop={compact ? 6 : undefined}
                onPress={onIncrease}
                accessibilityRole="button"
                accessibilityLabel="Aumentar quantidade"
            >
                <Feather name="plus" size={iconSize} color={colors.colorWhite} />
            </Pressable>
        </View>
    )
}
