import { useFocusEffect, useIsFocused } from "@react-navigation/native";
import { CameraView } from "expo-camera";
import { useCallback, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { CardLogo, Colors } from "../components";

export default function Screen4() {
	const [lanternOn, setLanternOn] = useState(false);
	const isFocused = useIsFocused();

	useFocusEffect(
		useCallback(() => {
			return () => setLanternOn(false);
		}, []),
	);

	return (
		<View style={[styles.container, {backgroundColor: lanternOn ? Colors.terceira : Colors.segunda,}]}>
			<TouchableOpacity onPress={() => setLanternOn(!lanternOn)}>
				
				<CardLogo texto={lanternOn ? "Desligar Sinal" : "Ligar Sinal"} />
			</TouchableOpacity>
			

		
			{/* Libera a câmera quando a aba não está visível, para a aba Câmera poder usá-la */}
			{isFocused && (
				<CameraView
					style={{width: 0, height: 0}}
					enableTorch={lanternOn}
					facing="back"
				/>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "space-evenly",
	},
});
