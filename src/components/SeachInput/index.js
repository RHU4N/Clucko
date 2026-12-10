import { Image, TextInput, View } from "react-native"
import { styles } from "./styles"
import { colors } from "../../themes/colors"
import searchIcon from "../../assets/images/searchIcon.png"

export const SearchInput = ({ placeholder, value, onChangeText }) => {
    return (
        <View style={styles.container}>
            <Image source={searchIcon} style={styles.icon} resizeMode="contain" />
            <TextInput
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor={colors.colorGray}
                value={value}
                onChangeText={onChangeText}
                autoCorrect={false}
                returnKeyType="search"
            />
        </View>
    )
}
