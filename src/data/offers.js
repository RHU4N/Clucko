import { colors } from "../themes/colors";

// Só a aparência das ofertas: nome, preço e foto vêm de products.js pelo productId

// Carrossel principal, na ordem do Figma
// rotate: inclinação (graus) | top: descida do card | overlap: quanto ele entra no anterior
// image: posição e tamanho da foto dentro do card
export const offers = [
    {
        productId: 3,
        title: "Clucko G\nFritas\nRefri",
        label: "MAIS PEDIDOS",
        backgroundColor: colors.colorLightRose,
        circleColor: colors.colorRosewood,
        circleOpacity: 0.19,
        compactTitle: true,
        rotate: -5,
        top: 32,
        overlap: 0,
        image: { left: 124, top: 51, width: 128, height: 128 },
    },
    {
        productId: 2,
        label: "Combo Principal",
        backgroundColor: colors.colorButterYellow,
        circleColor: colors.colorWarmYellow,
        circleOpacity: 1,
        featured: true,
        rotate: 0,
        top: 0,
        overlap: -14,
        image: { left: 147, top: 61, width: 139, height: 139 },
    },
    {
        productId: 1,
        title: "Clucko\nBurguer",
        label: "COMBO",
        backgroundColor: colors.colorLightPeach,
        circleColor: colors.colorSoftAmber,
        circleOpacity: 0.19,
        rotate: 5,
        top: 32,
        overlap: -10,
        image: { left: 122, top: 60, width: 123, height: 123 },
    },
    {
        productId: 5,
        title: "Cluckão\ne amigos",
        label: "MAIS PEDIDOS",
        backgroundColor: colors.colorButterYellow,
        circleColor: colors.colorRosewood,
        circleOpacity: 0.19,
        compactTitle: true,
        rotate: -5,
        top: 27,
        overlap: -22,
        image: { left: 137, top: 58, width: 127, height: 117 },
    },
    {
        productId: 4,
        label: "Combo Principal",
        backgroundColor: colors.colorBurntOrange,
        circleColor: colors.colorSoftAmber,
        circleOpacity: 1,
        featured: true,
        rotate: 0,
        top: 0,
        overlap: -6,
        image: { left: 142, top: 63, width: 128, height: 128 },
    },
    {
        productId: 6,
        label: "COMBO",
        backgroundColor: colors.colorTerracotta,
        circleColor: colors.colorSoftAmber,
        circleOpacity: 0.19,
        rotate: 5,
        top: 34,
        overlap: -10,
        image: { left: 128, top: 57, width: 122, height: 122 },
    },
];

export const quickOffers = [
    { productId: 1, description: "Frango crocante, fritas e refri" },
    { productId: 2, description: "Frango crocante e acompanhamentos" },
    { productId: 4, description: "Balde de frango e molhos variados" },
];
