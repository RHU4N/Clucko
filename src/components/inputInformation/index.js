import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { Feather } from "@react-native-vector-icons/feather";
import { styles } from "./styles";
import { colors } from "../../themes/colors";

export const InputInformation = ({
    label,
    icon,
    placeholder,
    opcionalhint,
    value,
    onChangeText,
    keyboardType,
    autoCapitalize,
    autoCorrect,
    secureTextEntry,
}) => {
    // Cada campo de senha guarda se está mostrando ou não o texto
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View>
            <Text style={styles.label}>{label}</Text>

            <View style={styles.field}>
                <Feather name={icon} size={22} color={colors.colorCharcoal} />

                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor={colors.colorGray}
                    value={value}
                    onChangeText={onChangeText}
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize}
                    autoCorrect={autoCorrect}
                    secureTextEntry={secureTextEntry && !showPassword}
                />

                {/* Olho só aparece nos campos de senha */}
                {secureTextEntry && (
                    <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={10}>
                        <Feather
                            name={showPassword ? "eye-off" : "eye"}
                            size={22}
                            color={colors.colorCharcoal}
                        />
                    </Pressable>
                )}
            </View>

            {opcionalhint && <Text style={styles.hint}>{opcionalhint}</Text>}
        </View>
    );
};
