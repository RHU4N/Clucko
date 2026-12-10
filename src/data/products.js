import cluckoBurger from "../assets/images/CluckoBurguer.png";
import comboClucko from "../assets/images/BucketSoda.png";
import cluckoG from "../assets/images/LargeBucketFriesSoda.png";
import cluckoMolhos from "../assets/images/cluckoMolhos.png";
import cluckaoFriends from "../assets/images/cluckaoFriends.png";
import multiClucko from "../assets/images/multiCLucko.png";

// Catálogo mockado: os outros lugares da Home usam estes mesmos produtos pelo id
export const products = [
    {
        id: 1,
        title: "Clucko Burger",
        description: "Frango, fritas e refri",
        price: 24.9,
        categories: ["combos", "burgers"],
        image: cluckoBurger,
    },
    {
        id: 2,
        title: "Combo Clucko",
        description: "Frango e acompanhamentos",
        price: 29.9,
        categories: ["combos", "frango"],
        image: comboClucko,
    },
    {
        id: 3,
        title: "Clucko G",
        description: "Balde, fritas e refri",
        price: 69.99,
        categories: ["combos", "frango"],
        image: cluckoG,
    },
    {
        id: 4,
        title: "Clucko Molhos",
        description: "Frango e molhos variados",
        price: 54.9,
        categories: ["combos", "frango"],
        image: cluckoMolhos,
    },
    {
        id: 5,
        title: "Cluckão e amigos",
        description: "Combo para compartilhar",
        price: 79.99,
        categories: ["combos", "frango"],
        image: cluckaoFriends,
    },
    {
        id: 6,
        title: "Multi Clucko",
        description: "Porções variadas",
        price: 179.9,
        categories: ["combos", "porcoes"],
        image: multiClucko,
    },
];

// 24.9 -> "R$ 24,90" (o preço continua sendo número no mock)
export const formatPrice = (price) => "R$ " + price.toFixed(2).replace(".", ",");
