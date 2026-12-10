import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    // ocupa a tela inteira, atrás do conteúdo
    container: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: "hidden",
    },
    // largura e altura do grupo vêm do index.js (proporcionais à tela)
    group: {
        position: "absolute",
    },
    icon: {
        position: "absolute",
    },
});
