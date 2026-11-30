import { MaterialCommunityIcons as Icon } from "@expo/vector-icons";
import {
	Alert,
	ScrollView,
	StyleSheet,
	TouchableOpacity,
	View,
} from "react-native";
import { CardLogo, CardTextInput, Colors } from "../components";

export default function Screen1() {
	return (
		<ScrollView
			style={styles.screen}
			contentContainerStyle={styles.container}
			keyboardShouldPersistTaps="handled"
		>
			<CardLogo />
			<View style={styles.cardInput}>
				<CardTextInput placeholder="Senha para que?" />
				<TouchableOpacity onPress={() => Alert.alert("Pressed")}>
					<Icon name="bat" size={50} color={Colors.quinta} />
				</TouchableOpacity>
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: Colors.segunda,
	},
	container: {
		flexGrow: 1,
		alignItems: "center",
		justifyContent: "space-evenly",
	},
	cardInput: {
		backgroundColor: Colors.quarta,
		marginBottom: 100,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		width: "80%",
		padding: 10,
		borderRadius: 10,
		borderWidth: 2,
		borderColor: Colors.sexta,
	},
});
