import { View, Text } from "react-native";
import { styles } from "./styles";

// Linha, texto e linha
// style: espaçamento do separador | textStyle: ajustes no texto
export const Divider = ({ title, style, textStyle }) => {
    return (
        <View style={[styles.divider, style]}>
            <View style={styles.line} />
            <Text style={[styles.dividerText, textStyle]}>{title}</Text>
            <View style={styles.line} />
        </View>
    );
};
