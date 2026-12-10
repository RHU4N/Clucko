import { Pressable, Image } from "react-native";
import { styles } from "./styles";
import back from "../../assets/images/Back.png";

// Botão voltar usado nas telas de cadastro, login e acompanhamento
// style e size: opcionais, para mudar posição e tamanho
export const BtnBack = ({ onPress, style, size }) => {
    return (
        // hitSlop deixa a área de toque maior que o botão
        <Pressable
            style={[styles.btnBack, style]}
            onPress={onPress}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
        >
            <Image
                source={back}
                style={[styles.imgBack, size && { width: size, height: size }]}
                resizeMode="contain"
            />
        </Pressable>
    );
};
