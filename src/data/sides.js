// Acompanhamentos e adicionais da ProductDetails.
// Cada produto (products.js) diz pelo id o que é incluso e o que é extra.
import chicken from "../assets/images/sides/sideChicken.png";
import fries from "../assets/images/sides/sideFries.png";
import assortedSodas from "../assets/images/sides/sideSodas.png";
import sauces from "../assets/images/sides/sideSauces.png";
import cocaCola from "../assets/images/sides/sodaCoca.png";
import guarana from "../assets/images/sides/sodaGuarana.png";
import kuat from "../assets/images/sides/sodaKuat.png";
import fantaOrange from "../assets/images/sides/sodaFanta.png";
import fantaGrape from "../assets/images/sides/sodaFantaUva.png";
import sprite from "../assets/images/sides/sodaSprite.png";
import { colors } from "../themes/colors";

// imageSize: tamanho da foto no Figma (algumas passam um pouco da área colorida)
// price só é cobrado quando o item aparece em availableExtras
export const sides = [
    {
        id: "chicken",
        title: "Frango",
        price: 0,
        image: chicken,
        imageSize: { width: 95, height: 69 },
        backgroundColor: colors.colorLightPeach,
    },
    {
        id: "fries",
        title: "Fritas",
        price: 0,
        image: fries,
        imageSize: { width: 60, height: 83 },
        backgroundColor: colors.colorLightCream,
    },
    {
        id: "soda",
        title: "Refri",
        price: 0,
        image: assortedSodas,
        imageSize: { width: 100, height: 100 },
        backgroundColor: colors.colorLightRose,
        isSoda: true,
    },
    {
        id: "extraFries",
        title: "Fritas extra",
        price: 9.9,
        image: fries,
        imageSize: { width: 60, height: 83 },
        backgroundColor: colors.colorButterYellow,
    },
    {
        id: "extraSoda",
        title: "Refri extra",
        price: 9.9,
        image: assortedSodas,
        imageSize: { width: 100, height: 100 },
        backgroundColor: colors.colorLightGray,
        isSoda: true,
    },
    {
        id: "sauces",
        title: "Molhos",
        price: 9.9,
        image: sauces,
        imageSize: { width: 89, height: 89 },
        backgroundColor: colors.colorBurntOrange,
    },
];

// Latas recortadas da foto de refrigerantes variados do Figma
export const sodas = [
    { id: "cola", title: "Coca-Cola", image: cocaCola },
    { id: "guarana", title: "Guaraná Antarctica", image: guarana },
    { id: "kuat", title: "Guaraná Kuat", image: kuat },
    { id: "fantaOrange", title: "Fanta Laranja", image: fantaOrange },
    { id: "fantaGrape", title: "Fanta Uva", image: fantaGrape },
    { id: "sprite", title: "Sprite", image: sprite },
];
