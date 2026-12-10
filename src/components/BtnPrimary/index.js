import { Pressable, Text } from "react-native";
import { styles } from "./styles";

// Botão principal (fundo preenchido)
// style e textStyle: opcionais, para ajustar o botão em um lugar específico (ex.: altura)
export const BtnPrimary = ({ title, onPress, style, textStyle, disabled }) => {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={[styles.btnPrimary, style, disabled && styles.btnDisabled]}
        >
            <Text style={[styles.txtBtnPrimary, textStyle]}>{title}</Text>
        </Pressable>
    );
};
