import { Image, Pressable, Text } from "react-native"
import { styles } from "./styles"

export const FilterMenuCard = ({ icon, title, selected, onPress }) => {
    return (
        <Pressable
            style={[styles.filter, selected && styles.filterSelected]}
            onPress={onPress}
            accessibilityRole="button"
            accessibilityState={{ selected }}
        >
            <Image source={icon} style={styles.image} resizeMode="contain" />
            <Text style={[styles.title, selected && styles.titleSelected]}>{title}</Text>
        </Pressable>
    )
}
