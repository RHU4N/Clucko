import { Image } from "react-native";
import logo from "../../assets/images/Logo.png";

export const Logo = ({ height, width }) => {
    return (
        <Image
            source={logo}
            style={{ height, width }}
            resizeMode="contain"
        />
    )
}
