import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useState } from "react";
import {
	Image,
	Linking,
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { Colors } from "../components";
import type { RootStackParamList } from "./MainNavigator";

const links = [
	{
		label: "GitHub",
		detail: "Projetos e código",
		url: "https://github.com/souvitorgabriel",
		icon: "github" as const,
	},
	{
		label: "LinkedIn",
		detail: "Experiência profissional",
		url: "https://www.linkedin.com/in/gabriel-souza-mobiledev",
		icon: "linkedin" as const,
	},
	{
		label: "BatFerramentas",
		detail: "Repositório deste projeto",
		url: "https://github.com/cursos-e-estudos/BatFerramentas",
		icon: "external-link" as const,
	},
];

export default function Home() {
	const [avatarFailed, setAvatarFailed] = useState(false);
	const navigation =
		useNavigation<NativeStackNavigationProp<RootStackParamList>>();

	return (
		<ScrollView
			style={styles.screen}
			contentContainerStyle={styles.content}
			showsVerticalScrollIndicator={false}
		>
			<View style={styles.intro}>
				<View style={styles.introMain}>
					<View style={styles.avatarFrame}>
						{!avatarFailed ? (
							<Image
								accessibilityLabel="Foto de perfil de Biel Souza"
								source={{
									uri: "https://github.com/souvitorgabriel.png?size=256",
								}}
								style={styles.avatar}
								onError={() => setAvatarFailed(true)}
							/>
						) : (
							<View style={styles.avatarFallback}>
								<Text style={styles.avatarInitials}>BS</Text>
							</View>
						)}
					</View>
					<View style={styles.introCopy}>
						<Text style={styles.eyebrow}>DESENVOLVEDOR MOBILE</Text>
						<Text style={styles.name}>Biel Souza</Text>
						<Text style={styles.bio}>O Batman desse projeto de estudo.</Text>
					</View>
				</View>
				<View style={styles.availability}>
					<View style={styles.availabilityDot} />
					<Text style={styles.availabilityText}>
						Aberto a conexões e projetos
					</Text>
				</View>
				<TouchableOpacity
					accessibilityRole="button"
					accessibilityLabel="Ver habilidades"
					activeOpacity={0.75}
					onPress={() => navigation.navigate("My Skills")}
					style={styles.skillsButton}
				>
					<FontAwesome name="code" size={17} color={Colors.setima} />
					<Text style={styles.skillsButtonText}>Ver habilidades</Text>
					<FontAwesome name="arrow-right" size={14} color={Colors.sexta} />
				</TouchableOpacity>
			</View>

			<View style={styles.linksSection}>
				<Text style={styles.sectionEyebrow}>ENCONTRE-ME</Text>
				<Text style={styles.sectionTitle}>Vamos nos conectar.</Text>
				<View style={styles.linkList}>
					{links.map((link) => (
						<LinkRow
							key={link.label}
							{...link}
							onPress={() => Linking.openURL(link.url)}
						/>
					))}
				</View>
			</View>
		</ScrollView>
	);
}

function LinkRow({
	label,
	detail,
	icon,
	onPress,
}: {
	label: string;
	detail: string;
	icon: (typeof links)[number]["icon"];
	onPress: () => void;
}) {
	return (
		<TouchableOpacity
			accessibilityLabel={`${label}: ${detail}`}
			accessibilityRole="link"
			activeOpacity={0.75}
			onPress={onPress}
			style={styles.linkRow}
		>
			<View style={styles.linkIcon}>
				<FontAwesome name={icon} size={19} color={Colors.setima} />
			</View>
			<View style={styles.linkCopy}>
				<Text style={styles.linkTitle}>{label}</Text>
				<Text style={styles.linkDetail}>{detail}</Text>
			</View>
			<FontAwesome name="external-link" size={14} color={Colors.sexta} />
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: Colors.segunda,
	},
	content: {
		flexGrow: 1,
		paddingHorizontal: 20,
		paddingTop: 16,
		paddingBottom: 20,
	},
	intro: {
		width: "100%",
		maxWidth: 520,
		alignSelf: "center",
		padding: 14,
		borderWidth: 1,
		borderColor: Colors.quarta,
		borderRadius: 12,
		backgroundColor: Colors.primeira,
	},
	introMain: {
		flexDirection: "row",
		alignItems: "center",
	},
	avatarFrame: {
		width: 90,
		height: 90,
		padding: 4,
		marginRight: 16,
		borderRadius: 45,
		borderWidth: 1,
		borderColor: Colors.sexta,
		backgroundColor: Colors.terceira,
	},
	avatar: {
		width: "100%",
		height: "100%",
		borderRadius: 41,
	},
	avatarFallback: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		borderRadius: 41,
		backgroundColor: Colors.quarta,
	},
	avatarInitials: {
		color: Colors.oitava,
		fontSize: 28,
		fontWeight: "700",
	},
	introCopy: {
		flex: 1,
	},
	eyebrow: {
		color: Colors.sexta,
		fontSize: 11,
		fontWeight: "700",
	},
	name: {
		marginTop: 4,
		color: Colors.oitava,
		fontSize: 27,
		fontWeight: "700",
	},
	bio: {
		marginTop: 5,
		color: Colors.oitava,
		fontSize: 14,
		lineHeight: 20,
		opacity: 0.78,
	},
	availability: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		gap: 6,
		marginTop: 8,
		paddingTop: 8,
		borderTopWidth: 1,
		borderTopColor: Colors.quarta,
	},
	availabilityDot: {
		width: 8,
		height: 8,
		borderRadius: 4,
		backgroundColor: Colors.setima,
	},
	availabilityText: {
		flexShrink: 1,
		color: Colors.oitava,
		fontSize: 13,
		lineHeight: 18,
	},
	skillsButton: {
		minHeight: 44,
		flexDirection: "row",
		alignItems: "center",
		gap: 10,
		marginTop: 12,
		paddingHorizontal: 12,
		borderRadius: 8,
		backgroundColor: Colors.terceira,
	},
	skillsButtonText: {
		flex: 1,
		color: Colors.setima,
		fontSize: 15,
		fontWeight: "700",
	},
	linksSection: {
		width: "100%",
		maxWidth: 520,
		alignSelf: "center",
		marginTop: 16,
	},
	sectionEyebrow: {
		color: Colors.quinta,
		fontSize: 12,
		fontWeight: "700",
	},
	sectionTitle: {
		marginTop: 6,
		marginBottom: 14,
		color: Colors.oitava,
		fontSize: 23,
		fontWeight: "700",
	},
	linkList: {
		gap: 10,
	},
	linkRow: {
		minHeight: 72,
		flexDirection: "row",
		alignItems: "center",
		paddingHorizontal: 15,
		paddingVertical: 12,
		borderWidth: 1,
		borderColor: Colors.quarta,
		borderRadius: 8,
		backgroundColor: Colors.primeira,
	},
	linkIcon: {
		width: 40,
		height: 40,
		alignItems: "center",
		justifyContent: "center",
		marginRight: 13,
		borderRadius: 20,
		backgroundColor: Colors.terceira,
	},
	linkCopy: {
		flex: 1,
	},
	linkTitle: {
		color: Colors.oitava,
		fontSize: 15,
		fontWeight: "700",
	},
	linkDetail: {
		marginTop: 4,
		color: Colors.oitava,
		fontSize: 12,
		opacity: 0.65,
	},
});
