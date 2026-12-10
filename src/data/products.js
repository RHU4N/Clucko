import cluckoBurger from "../assets/images/CluckoBurguer.png";
import comboClucko from "../assets/images/BucketSoda.png";
import cluckoG from "../assets/images/LargeBucketFriesSoda.png";
import cluckoMolhos from "../assets/images/cluckoMolhos.png";
import cluckaoFriends from "../assets/images/cluckaoFriends.png";
import multiClucko from "../assets/images/multiCLucko.png";
import { colors } from "../themes/colors";

// Catálogo mockado: os outros lugares da Home usam estes mesmos produtos pelo id
export const products = [
    {
        id: 1,
        title: "Clucko Burger",
        description: "Frango, fritas e refri",
        price: 24.9,
        categories: ["combos", "burgers"],
        image: cluckoBurger,
        cardColor: colors.colorLightPeach,
        // detalhes (mock: textos e composição demonstrativos)
        subtitle: "Combo individual",
        detailsTitle: "Crocância no pão",
        detailsDescription: "Burger de frango crocante com salada, batatas fritas e refrigerante. Um combo completo para matar a fome.",
        promotion: true,
        crispy: true,
        includedSides: ["chicken", "fries", "soda"],
        availableExtras: ["extraFries", "extraSoda", "sauces"],
    },
    {
        id: 2,
        title: "Combo Clucko",
        description: "Frango e acompanhamentos",
        price: 29.9,
        categories: ["combos", "frango"],
        image: comboClucko,
        cardColor: colors.colorLightCream,
        // detalhes (mock: textos e composição demonstrativos)
        subtitle: "Combo principal",
        detailsTitle: "O clássico da casa",
        detailsDescription: "Balde de frango crocante com batatas fritas e refrigerante. O pedido certo para qualquer hora.",
        promotion: true,
        crispy: true,
        includedSides: ["chicken", "fries", "soda"],
        availableExtras: ["extraFries", "extraSoda", "sauces"],
    },
    {
        id: 3,
        title: "Clucko G",
        description: "Balde, fritas e refri",
        price: 69.99,
        categories: ["combos", "frango"],
        image: cluckoG,
        cardColor: colors.colorLightRose,
        // detalhes (textos do Figma)
        subtitle: "Combo para compartilhar",
        detailsTitle: "Crocância para compartilhar",
        detailsDescription: "Balde grande de frango crocante, batatas fritas e refrigerante. O combo perfeito para dividir com os amigos.",
        rating: 4.5,
        reviewCount: 55,
        promotion: true,
        freeDelivery: true,
        crispy: true,
        includedSides: ["chicken", "fries", "soda"],
        availableExtras: ["extraFries", "extraSoda", "sauces"],
    },
    {
        id: 4,
        title: "Clucko Molhos",
        description: "Frango e molhos variados",
        price: 54.9,
        categories: ["combos", "frango"],
        image: cluckoMolhos,
        cardColor: colors.colorLightCream,
        // detalhes (mock: textos e composição demonstrativos)
        subtitle: "Frango com molhos",
        detailsTitle: "Para mergulhar sem medo",
        detailsDescription: "Pedaços de frango crocante acompanhados de uma seleção de molhos variados.",
        crispy: true,
        includedSides: ["chicken", "sauces"],
        availableExtras: ["extraFries", "extraSoda"],
    },
    {
        id: 5,
        title: "Cluckão e amigos",
        description: "Combo para compartilhar",
        price: 79.99,
        categories: ["combos", "frango"],
        image: cluckaoFriends,
        cardColor: colors.colorButterYellow,
        // detalhes (mock: textos e composição demonstrativos)
        subtitle: "Para a galera",
        detailsTitle: "Reúna os amigos",
        detailsDescription: "Baldes de frango crocante, porções de fritas e refrigerantes para dividir com a turma toda.",
        crispy: true,
        includedSides: ["chicken", "fries", "soda"],
        availableExtras: ["extraFries", "extraSoda", "sauces"],
    },
    {
        id: 6,
        title: "Multi Clucko",
        description: "Porções variadas",
        price: 179.9,
        categories: ["combos", "porcoes"],
        image: multiClucko,
        cardColor: colors.colorLightPeach,
        // detalhes (mock: textos e composição demonstrativos)
        subtitle: "Porções variadas",
        detailsTitle: "Um banquete de porções",
        detailsDescription: "Tábua com frango crocante, batatas fritas e outras porções para compartilhar sem pressa.",
        crispy: true,
        includedSides: ["chicken", "fries"],
        availableExtras: ["extraFries", "extraSoda", "sauces"],
    },
];

// 24.9 -> "R$ 24,90" (o preço continua sendo número no mock)
export const formatPrice = (price) => "R$ " + price.toFixed(2).replace(".", ",");
