import { createDrawerNavigator } from "@react-navigation/drawer";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StyleSheet, Text } from "react-native";
import { Colors } from "../components";
import AboutApp from "./AboutApp";
import ArkhamGames from "./ArkhamGames";
import Home from "./Home";
import MySkills from "./MySkills";
import PrivacyPolicy from "./PrivacyPolicy";
import Screen2 from "./Screen2";
import Screen3 from "./Screen3";
import Screen4 from "./Screen4";
import Screen5 from "./Screen5";

export type RootStackParamList = {
	Principal: undefined;
	"My Skills": undefined;
	"Paleta de Cores": undefined;
	"Política de Privacidade": undefined;
};

const TopTab = createMaterialTopTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function MainNavigator() {
	return (
		<Stack.Navigator
			screenOptions={{
				headerStyle: { backgroundColor: Colors.terceira },
				headerTintColor: Colors.oitava,
				headerTitleStyle: { fontWeight: "700" },
				contentStyle: { backgroundColor: Colors.segunda },
			}}
		>
			<Stack.Screen
				name="Principal"
				component={DrawerComponent}
				options={{ headerShown: false, title: "Voltar" }}
			/>
			<Stack.Screen name="My Skills" component={MySkills} />
			<Stack.Screen name="Paleta de Cores" component={Screen2} />
			<Stack.Screen name="Política de Privacidade" component={PrivacyPolicy} />
		</Stack.Navigator>
	);
}

function DrawerComponent() {
	return (
		<Drawer.Navigator
			initialRouteName="Ferramentas"
			screenOptions={{
				headerStyle: {
					backgroundColor: Colors.terceira,
				},
				headerTintColor: Colors.quinta,
				headerTitleStyle: {
					color: Colors.oitava,
					fontWeight: "700",
				},
				drawerStyle: {
					backgroundColor: Colors.primeira,
				},
				drawerActiveBackgroundColor: Colors.quarta,
				drawerActiveTintColor: Colors.setima,
				drawerInactiveTintColor: Colors.oitava,
				drawerLabelStyle: {
					fontSize: 15,
					fontWeight: "600",
				},
				drawerItemStyle: {
					marginHorizontal: 10,
					borderRadius: 8,
				},
			}}
		>
			<Drawer.Screen name="Ferramentas" component={TopTabComponent} />
			<Drawer.Screen name="Jogos Arkham" component={ArkhamGames} />
			<Drawer.Screen name="Sobre o dev" component={Home} />
			<Drawer.Screen name="Sobre o app" component={AboutApp} />
		</Drawer.Navigator>
	);
}

function TopTabComponent() {
	return (
		<TopTab.Navigator
			screenOptions={{
				// Barra de Abas (Tab Bar)
				tabBarStyle: {
					backgroundColor: Colors.primeira,
					height: 60,
				},
				tabBarActiveTintColor: Colors.setima,
				tabBarInactiveTintColor: Colors.oitava,

				// Largura automática para cada aba caber o nome inteiro em uma linha
				tabBarItemStyle: {
					width: "auto",
					height: 60,
					paddingHorizontal: 16,
				},
				tabBarLabel: ({ color, children }) => (
					<Text numberOfLines={1} style={[styles.tabLabel, { color }]}>
						{children}
					</Text>
				),
				tabBarScrollEnabled: true,
				tabBarIndicatorStyle: {
					backgroundColor: Colors.quinta,
					height: "100%",
				},
			}}
		>
			<TopTab.Screen name="Bat Sinal 🔦" component={Screen4} />
			<TopTab.Screen name="Gerador de senhas" component={Screen3} />
			<TopTab.Screen name="Câmera 📷" component={Screen5} />
		</TopTab.Navigator>
	);
}

const styles = StyleSheet.create({
	tabLabel: {
		fontSize: 14,
		margin: 4,
		textAlign: "center",
	},
});
