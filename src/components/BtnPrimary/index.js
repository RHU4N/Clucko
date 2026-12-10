import { Pressable, Text } from "react-native";
import { styles } from "./styles";

// Botão principal (fundo preenchido)
// style: opcional, para ajustar o botão em uma tela específica (ex.: altura)
export const BtnPrimary = ({ title, onPress, style }) => {
    return (
        <Pressable onPress={onPress} style={[styles.btnPrimary, style]}>
            <Text style={styles.txtBtnPrimary}>{title}</Text>
        </Pressable>
    );
};
