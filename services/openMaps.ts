// open the maps ! woah!

import { Alert, Linking, Platform } from "react-native";

export async function openMaps(latitude: number, longitude: number) {
	// open a certain app depending on the device (apple opens apple maps, android opens google maps)
	const url =
		Platform.OS === "ios"
			? `http://maps.apple.com/?daddr=${latitude},${longitude}`
			: `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
	try {
		await Linking.openURL(url);
	} catch {
		Alert.alert("Could not open Maps", "No maps app is available on this device.");
	}
}
