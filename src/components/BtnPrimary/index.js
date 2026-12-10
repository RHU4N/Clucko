import { Pressable, Text } from "react-native";
import { styles } from "./styles";

// Botão principal (fundo preenchido)
export const BtnPrimary = ({ title, onPress }) => {
    return (
        <Pressable onPress={onPress} style={styles.btnPrimary}>
            <Text style={styles.txtBtnPrimary}>{title}</Text>
        </Pressable>
    );
};
