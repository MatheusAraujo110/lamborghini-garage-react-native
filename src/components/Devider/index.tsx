import { View } from "react-native";
import { styles } from "./style";

export default function Devider() {
    return (
        <View style={styles.dividerContainer}>
            <View style={styles.divider}></View>
        </View>
    )
}