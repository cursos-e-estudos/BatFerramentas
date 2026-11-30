import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { Colors } from "../components";
import type { RootStackParamList } from "./MainNavigator";

export default function AboutApp() {
	const navigation =
		useNavigation<NativeStackNavigationProp<RootStackParamList>>();

	return (
		<ScrollView style={styles.screen} contentContainerStyle={styles.content}>
			<Text style={styles.eyebrow}>BAT FERRAMENTAS</Text>
			<Text style={styles.title}>Sobre o app</Text>
			<Text style={styles.description}>
				Conheça os detalhes e as informações do projeto.
			</Text>

			<TouchableOpacity
				accessibilityRole="button"
				accessibilityLabel="Paleta de cores: inspirada nas cores de Batman: Arkham Asylum"
				activeOpacity={0.75}
				onPress={() => navigation.navigate("Paleta de Cores")}
				style={styles.button}
			>
				<View style={styles.icon}>
					<FontAwesome name="paint-brush" size={20} color={Colors.setima} />
				</View>
				<View style={styles.buttonCopy}>
					<Text style={styles.buttonTitle}>Paleta de cores</Text>
					<Text style={styles.buttonDetail}>
						Inspirada nas cores de Batman: Arkham Asylum.
					</Text>
				</View>
				<FontAwesome name="arrow-right" size={14} color={Colors.sexta} />
			</TouchableOpacity>

			<TouchableOpacity
				accessibilityRole="button"
				accessibilityLabel="Política de Privacidade"
				activeOpacity={0.75}
				onPress={() => navigation.navigate("Política de Privacidade")}
				style={styles.button}
			>
				<View style={styles.icon}>
					<FontAwesome name="shield" size={20} color={Colors.setima} />
				</View>
				<View style={styles.buttonCopy}>
					<Text style={styles.buttonTitle}>Política de Privacidade</Text>
					<Text style={styles.buttonDetail}>
						Como o app trata suas informações.
					</Text>
				</View>
				<FontAwesome name="arrow-right" size={14} color={Colors.sexta} />
			</TouchableOpacity>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: Colors.segunda,
	},
	content: {
		width: "100%",
		maxWidth: 560,
		alignSelf: "center",
		paddingHorizontal: 22,
		paddingTop: 30,
		paddingBottom: 36,
	},
	eyebrow: {
		color: Colors.sexta,
		fontSize: 11,
		fontWeight: "700",
		letterSpacing: 0.6,
	},
	title: {
		marginTop: 8,
		color: Colors.oitava,
		fontSize: 28,
		fontWeight: "700",
	},
	description: {
		marginTop: 8,
		marginBottom: 24,
		color: Colors.oitava,
		fontSize: 14,
		lineHeight: 21,
		opacity: 0.75,
	},
	button: {
		minHeight: 76,
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 10,
		padding: 14,
		borderWidth: 1,
		borderColor: Colors.quarta,
		borderRadius: 8,
		backgroundColor: Colors.primeira,
	},
	icon: {
		width: 42,
		height: 42,
		alignItems: "center",
		justifyContent: "center",
		marginRight: 13,
		borderRadius: 21,
		backgroundColor: Colors.terceira,
	},
	buttonCopy: {
		flex: 1,
		marginRight: 8,
	},
	buttonTitle: {
		color: Colors.oitava,
		fontSize: 15,
		fontWeight: "700",
	},
	buttonDetail: {
		marginTop: 4,
		color: Colors.oitava,
		fontSize: 12,
		lineHeight: 17,
		opacity: 0.7,
	},
});
