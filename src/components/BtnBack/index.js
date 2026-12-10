import { Pressable, Image } from "react-native";
import { styles } from "./styles";
import back from "../../assets/images/Back.png";

// Botão voltar usado nas telas de cadastro e login
export const BtnBack = ({ onPress }) => {
    return (
        // hitSlop deixa a área de toque maior que o botão
        <Pressable style={styles.btnBack} onPress={onPress} hitSlop={12}>
            <Image source={back} style={styles.imgBack} resizeMode="contain" />
        </Pressable>
    );
};
