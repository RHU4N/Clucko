import { Image, Pressable, Text, View } from "react-native"
import { Feather } from "@react-native-vector-icons/feather"
import { styles } from "./styles"
import { colors } from "../../themes/colors"

// Card de acompanhamento
// include: texto de baixo ("Incluso" ou o valor)
// onPress: só os adicionais recebem (incluso não pode ser removido)
// onSodaPress: só os refrigerantes recebem (mostra o botão "Tipos refri")
export const ComplementCard = ({
    img,
    imgSize,
    title,
    include,
    backgroundColor,
    selected,
    onPress,
    onSodaPress,
}) => {
    return (
        <View style={styles.wrapper}>
            <Pressable
                style={[styles.card, selected && styles.cardSelected]}
                onPress={onPress}
                disabled={!onPress}
                accessibilityRole={onPress ? "checkbox" : undefined}
                accessibilityState={onPress ? { checked: selected } : undefined}
            >
                <View style={[styles.photoBox, { backgroundColor }]}>
                    <Image source={img} style={imgSize} resizeMode="contain" />
                </View>
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                <Text style={styles.include}>{include}</Text>
                {selected && (
                    <View style={styles.check}>
                        <Feather name="check" size={13} color={colors.colorWhite} />
                    </View>
                )}
            </Pressable>

            {/* fica por cima do card (e não dentro) para não marcar o adicional sem querer */}
            {onSodaPress && (
                <Pressable
                    style={styles.sodaArea}
                    onPress={onSodaPress}
                    hitSlop={{ top: 8 }}
                    accessibilityRole="button"
                    accessibilityLabel={`Tipos de refrigerante para ${title}`}
                >
                    <View style={styles.sodaButton}>
                        <Text style={styles.sodaText}>Tipos refri</Text>
                        <Feather name="chevron-down" size={11} color={colors.colorDarkWine} />
                    </View>
                </Pressable>
            )}
        </View>
    )
}
