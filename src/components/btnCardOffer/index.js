import { Pressable, Text } from "react-native"
import { styles } from "./styles"

// Nome com letra maiúscula: o React só trata como componente assim
export const BtnCardOffer = ({ title, onPress }) => {
    return (
        <Pressable style={styles.button} onPress={onPress} hitSlop={8}>
            <Text style={styles.text}>{title}</Text>
        </Pressable>
    )
}
