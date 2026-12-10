import { Pressable, Text } from "react-native";
import { styles } from "./styles";

// Botão principal (fundo preenchido)
// style e textStyle: opcionais, para ajustar o botão em um lugar específico (ex.: altura)
export const BtnPrimary = ({ title, onPress, style, textStyle }) => {
    return (
        <Pressable onPress={onPress} style={[styles.btnPrimary, style]}>
            <Text style={[styles.txtBtnPrimary, textStyle]}>{title}</Text>
        </Pressable>
    );
};
