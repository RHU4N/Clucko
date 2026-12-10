import { View, Image } from "react-native";
import { styles } from "./style";
import { colors } from "../../themes/colors";
import iconChickenLeg from "../../assets/images/pattern/iconChickenLeg.png";
import iconChickenDrumstick from "../../assets/images/pattern/iconChickenDrumstick.png";
import iconChickenThigh from "../../assets/images/pattern/iconChickenThigh.png";
import iconFluentChicken from "../../assets/images/pattern/iconFluentChicken.png";
import iconGriddyChicken from "../../assets/images/pattern/iconGriddyChicken.png";
import iconGrilledChicken from "../../assets/images/pattern/iconGrilledChicken.png";
import iconRoastChicken from "../../assets/images/pattern/iconRoastChicken.png";

// Modelos de grupo do Figma: três ícones dentro de uma caixa de 64 x 64
const groups = {
    A: [
        { source: iconFluentChicken, x: 3, y: 7, size: 30, rotate: "-22deg" },
        { source: iconChickenLeg, x: 31, y: 11, size: 30, rotate: "0deg" },
        { source: iconGrilledChicken, x: 19, y: 34, size: 30, rotate: "0deg" },
    ],
    B: [
        { source: iconGriddyChicken, x: 2, y: 20, size: 30, rotate: "0deg" },
        { source: iconChickenDrumstick, x: 23, y: 3, size: 30, rotate: "0deg" },
        { source: iconGrilledChicken, x: 28, y: 30, size: 30, rotate: "0deg" },
    ],
    C: [
        { source: iconRoastChicken, x: 5, y: 22, size: 26, rotate: "0deg" },
        { source: iconChickenDrumstick, x: 22, y: 3, size: 30, rotate: "0deg" },
        { source: iconGrilledChicken, x: 28, y: 30, size: 30, rotate: "0deg" },
    ],
    D: [
        { source: iconChickenThigh, x: 32, y: 21, size: 24, rotate: "0deg" },
        { source: iconRoastChicken, x: 17, y: 37, size: 20, rotate: "0deg" },
        { source: iconGriddyChicken, x: 12, y: 3, size: 30, rotate: "0deg" },
    ],
};

// Onde cada grupo aparece em cada tela (posições fixas em %)
const patterns = {
    splash: [
        { group: "D", top: "1%", left: "1%", rotate: "15deg" },
        { group: "A", top: "4%", left: "41%", rotate: "-12deg" },
        { group: "A", top: "-1%", left: "81%", rotate: "9deg" },
        { group: "A", top: "12%", left: "18%", rotate: "-20deg" },
        { group: "B", top: "10%", left: "62%", rotate: "19deg" },
        { group: "C", top: "16%", left: "91%", rotate: "-14deg" },
        { group: "C", top: "23%", left: "-4%", rotate: "22deg" },
        { group: "B", top: "24%", left: "36%", rotate: "-7deg" },
        { group: "A", top: "26%", left: "73%", rotate: "13deg" },
        { group: "B", top: "36%", left: "4%", rotate: "-16deg" },
        { group: "C", top: "43%", left: "85%", rotate: "16deg" },
        { group: "D", top: "56%", left: "-3%", rotate: "-8deg" },
        { group: "A", top: "59%", left: "83%", rotate: "-23deg" },
        { group: "B", top: "68%", left: "20%", rotate: "9deg" },
        { group: "C", top: "65%", left: "60%", rotate: "-14deg" },
        { group: "D", top: "80%", left: "0%", rotate: "16deg" },
        { group: "A", top: "78%", left: "45%", rotate: "-18deg" },
        { group: "B", top: "80%", left: "87%", rotate: "7deg" },
        { group: "C", top: "92%", left: "18%", rotate: "-10deg" },
        { group: "D", top: "95%", left: "67%", rotate: "19deg" },
    ],
    loginRegister: [
        { group: "A", top: "7%", left: "1%", rotate: "17deg" },
        { group: "C", top: "3%", left: "43%", rotate: "-14deg", scale: 0.85 },
        { group: "B", top: "4%", left: "83%", rotate: "-12deg" },
        { group: "C", top: "26%", left: "-7%", rotate: "9deg" },
        { group: "D", top: "37%", left: "89%", rotate: "-23deg" },
        { group: "A", top: "41%", left: "21%", rotate: "12deg", scale: 0.85 },
        { group: "A", top: "56%", left: "3%", rotate: "-8deg" },
        { group: "C", top: "59%", left: "45%", rotate: "-19deg", scale: 0.8 },
        { group: "B", top: "61%", left: "79%", rotate: "15deg" },
        { group: "C", top: "87%", left: "-1%", rotate: "-17deg" },
        { group: "D", top: "94%", left: "80%", rotate: "11deg" },
        { group: "A", top: "94%", left: "42%", rotate: "9deg", scale: 0.9 },
    ],
    register: [
        { group: "B", top: "8%", left: "8%", rotate: "17deg" },
        { group: "D", top: "1%", left: "49%", rotate: "12deg", scale: 0.8 },
        { group: "C", top: "4%", left: "82%", rotate: "-12deg" },
        { group: "D", top: "22%", left: "-9%", rotate: "9deg" },
        { group: "A", top: "25%", left: "94%", rotate: "-23deg" },
        { group: "B", top: "47%", left: "-6%", rotate: "-8deg" },
        { group: "B", top: "62%", left: "64%", rotate: "-18deg", scale: 0.7 },
        { group: "C", top: "66%", left: "90%", rotate: "15deg" },
        { group: "D", top: "74%", left: "15%", rotate: "16deg", scale: 0.75 },
        { group: "D", top: "94%", left: "-4%", rotate: "-17deg" },
        { group: "B", top: "97%", left: "47%", rotate: "-11deg", scale: 0.8 },
        { group: "A", top: "97%", left: "84%", rotate: "11deg" },
    ],
    login: [
        { group: "C", top: "8%", left: "9%", rotate: "17deg" },
        { group: "A", top: "0%", left: "49%", rotate: "-13deg", scale: 0.85 },
        { group: "D", top: "3%", left: "79%", rotate: "-12deg" },
        { group: "A", top: "21%", left: "-5%", rotate: "9deg" },
        { group: "B", top: "24%", left: "93%", rotate: "-23deg" },
        { group: "C", top: "40%", left: "-6%", rotate: "-8deg" },
        { group: "C", top: "54%", left: "63%", rotate: "16deg", scale: 0.85 },
        { group: "A", top: "56%", left: "39%", rotate: "-11deg", scale: 0.7 },
        { group: "D", top: "65%", left: "85%", rotate: "15deg" },
        { group: "C", top: "87%", left: "44%", rotate: "11deg", scale: 0.7 },
        { group: "B", top: "94%", left: "83%", rotate: "11deg" },
        { group: "A", top: "94%", left: "4%", rotate: "-17deg" },
    ],
    // só a área Off White de cima (header + foto)
    productDetails: [
        { group: "A", top: "0%", left: "0%", rotate: "16deg" },
        { group: "B", top: "4%", left: "78%", rotate: "11deg" },
        { group: "C", top: "16%", left: "20%", rotate: "11deg", scale: 0.7 },
        { group: "D", top: "29%", left: "85%", rotate: "15deg" },
        { group: "A", top: "43%", left: "-3%", rotate: "-8deg" },
        { group: "B", top: "49%", left: "82%", rotate: "-13deg" },
        { group: "C", top: "70%", left: "6%", rotate: "-17deg" },
        { group: "A", top: "80%", left: "81%", rotate: "-23deg" },
        { group: "D", top: "79%", left: "33%", rotate: "-11deg", scale: 0.8 },
    ],
    // atrás do header e do card de acompanhamento (nunca sobre o mapa)
    maps: [
        { group: "A", top: "20%", left: "1%", rotate: "17deg" },
        { group: "B", top: "40%", left: "22%", rotate: "-12deg", scale: 0.8 },
        { group: "C", top: "28%", left: "82%", rotate: "11deg" },
        { group: "D", top: "44%", left: "70%", rotate: "-14deg" },
        { group: "A", top: "66%", left: "-5%", rotate: "-9deg", scale: 0.8 },
        { group: "B", top: "78%", left: "90%", rotate: "13deg", scale: 0.8 },
    ],
    // atrás do header e dos cards do carrinho
    cart: [
        { group: "A", top: "0%", left: "3%", rotate: "-14deg", scale: 0.8 },
        { group: "B", top: "0%", left: "78%", rotate: "11deg" },
        { group: "C", top: "13%", left: "18%", rotate: "-8deg" },
        { group: "D", top: "17%", left: "88%", rotate: "-12deg" },
        { group: "A", top: "46%", left: "-3%", rotate: "-14deg", scale: 0.8 },
        { group: "B", top: "48%", left: "82%", rotate: "11deg" },
        { group: "C", top: "73%", left: "35%", rotate: "-8deg" },
        { group: "D", top: "91%", left: "-3%", rotate: "-12deg" },
        { group: "A", top: "92%", left: "82%", rotate: "-14deg", scale: 0.8 },
    ],
    homeHeader: [
        { group: "C", top: "2%", left: "4%", rotate: "15deg" },
        { group: "B", top: "9%", left: "77%", rotate: "-12deg" },
        { group: "A", top: "52%", left: "85%", rotate: "10deg" },
        { group: "D", top: "34%", left: "19%", rotate: "-18deg" },
    ],
    home: [
        { group: "A", top: "3%", left: "44%", rotate: "-13deg" },
        { group: "B", top: "11%", left: "86%", rotate: "14deg", scale: 0.85 },
        { group: "C", top: "37%", left: "2%", rotate: "17deg" },
        { group: "D", top: "41%", left: "83%", rotate: "-12deg", scale: 0.85 },
        { group: "A", top: "46%", left: "44%", rotate: "9deg" },
        { group: "B", top: "62%", left: "-3%", rotate: "-23deg" },
        { group: "C", top: "70%", left: "84%", rotate: "16deg" },
        { group: "D", top: "74%", left: "18%", rotate: "-11deg", scale: 0.7 },
        { group: "A", top: "92%", left: "-5%", rotate: "11deg" },
        { group: "B", top: "95%", left: "88%", rotate: "-8deg" },
    ],
};

export const BackgroundPattern = ({ variant = "splash", color = colors.colorBlack, opacity = 0.2, size = 1 }) => {
    return (
        // pointerEvents="none": o fundo não bloqueia os toques nos botões
        <View style={[styles.container, { opacity: opacity }]} pointerEvents="none">
            {patterns[variant].map((item, index) => {
                // tamanho final = escala do grupo (quando houver) x prop size
                const scale = (item.scale || 1) * size;

                return (
                    <View
                        key={index}
                        style={[
                            styles.group,
                            {
                                top: item.top,
                                left: item.left,
                                width: Math.ceil(64 * scale),
                                height: Math.ceil(64 * scale),
                                transform: [{ rotate: item.rotate }],
                            },
                        ]}
                    >
                        {groups[item.group].map((icon, iconIndex) => (
                            <Image
                                key={iconIndex}
                                source={icon.source}
                                resizeMode="contain"
                                style={[
                                    styles.icon,
                                    {
                                        left: Math.ceil(icon.x * scale),
                                        top: Math.ceil(icon.y * scale),
                                        width: Math.ceil(icon.size * scale),
                                        height: Math.ceil(icon.size * scale),
                                        tintColor: color,
                                        transform: [{ rotate: icon.rotate }],
                                    },
                                ]}
                            />
                        ))}
                    </View>
                );
            })}
        </View>
    );
};
