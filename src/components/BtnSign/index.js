import { Pressable, Text } from "react-native";
import { styles } from "./styles";

// Botão secundário (contorno), usado para criar conta
export const BtnSign = ({ title, onPress }) => {
    return (
        <Pressable onPress={onPress} style={styles.btnSign}>
            <Text style={styles.txtBtnSign}>{title}</Text>
        </Pressable>
    );
};
