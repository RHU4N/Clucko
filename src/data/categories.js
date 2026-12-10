// No Figma os filtros usam as mesmas fotos dos produtos (e o logo em "Todos")
import logo from "../assets/images/Logo.png";
import cluckoBurger from "../assets/images/CluckoBurguer.png";
import bucketSoda from "../assets/images/BucketSoda.png";
import largeBucket from "../assets/images/LargeBucketFriesSoda.png";
import cluckoMolhos from "../assets/images/cluckoMolhos.png";
import multiClucko from "../assets/images/multiCLucko.png";

export const categories = [
    { id: "all", title: "Todos", image: logo },
    { id: "combos", title: "Combos", image: bucketSoda },
    { id: "frango", title: "Frango", image: largeBucket },
    { id: "burgers", title: "Burgers", image: cluckoBurger },
    { id: "porcoes", title: "Porções", image: multiClucko },
    { id: "molhos", title: "Molhos", image: cluckoMolhos },
    { id: "bebidas", title: "Bebidas", image: bucketSoda },
];
