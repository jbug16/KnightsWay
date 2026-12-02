import { useState } from "react";
import { Modal, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import PlaceSheet from "../../components/map/PlaceSheet";
import ParkingRow from "../../components/parking/ParkingRow";
import ScreenHeader from "../../components/ui/ScreenHeader";
import { Colors } from "../../constants/colors";
import { Spacing } from "../../constants/spacing";
import { findParking } from "../../services/placeSearch";

// placeholder fullness since i didn't have time to get real data!!
const fullness: Record<string, number> = {
	PGA: 50,
	PGB: 10,
	PGC: 98,
	PGD: 35,
	PGH: 72,
	PGI: 67,
	LIBRA: 24,
};

export default function ParkingScreen() {
	// the garage/lot/parking row the user tapped
	const [selectedCode, setSelectedCode] = useState<string | null>(null);

	return (
		<SafeAreaView style={styles.container} edges={["top"]}>
			<ScreenHeader title="Parking" />

			<ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
				{findParking().map((garage) => (
					<ParkingRow
						key={garage.code}
						favorite={garage.code === "PGA"}
						name={garage.name}
						status={fullness[garage.code]}
						onPress={() => setSelectedCode(garage.code)}
					/>
				))}
			</ScrollView>

			<Modal
				visible={selectedCode !== null}
				transparent={true}
				onRequestClose={() => setSelectedCode(null)}
			>
				{selectedCode ? (
					<PlaceSheet code={selectedCode} onClose={() => setSelectedCode(null)} backdrop={true} />
				) : null}
			</Modal>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: Colors.background,
	},

	list: {
		paddingHorizontal: Spacing.base,
		gap: Spacing.md,
	},

	listContent: {
		paddingBottom: Spacing.base,
		gap: Spacing.sm,
	},
});
