import { Text, View } from "react-native"
import { Feather } from "@react-native-vector-icons/feather"
import { styles } from "./styles"
import { colors } from "../../themes/colors"

// Uma tag do produto (oferta, frete grátis, avaliação...)
export const Tags = ({ title, icon, backgroundColor }) => {
    return (
        <View style={[styles.tag, { backgroundColor }]}>
            <Feather name={icon} size={16} color={colors.colorDarkWine} />
            <Text style={styles.text}>{title}</Text>
        </View>
    )
}
