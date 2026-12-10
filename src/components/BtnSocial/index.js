import { Pressable, Image, Text } from "react-native";
import { styles } from "./styles";

// Botão de login social (logo da marca + texto)
export const BtnSocial = ({ title, icon, onPress }) => {
    return (
        <Pressable onPress={onPress} style={styles.btnSocial}>
            <Image source={icon} style={styles.icon} resizeMode="contain" />
            <Text style={styles.txtBtnSocial}>{title}</Text>
        </Pressable>
    );
};
