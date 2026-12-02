import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ParkingRow from "../../components/parking/ParkingRow";
import ScreenHeader from "../../components/ui/ScreenHeader";
import { Colors } from "../../constants/colors";
import { Spacing } from "../../constants/spacing";

export default function ParkingScreen() {
	return (
		<SafeAreaView style={styles.container} edges={["top"]}>
			<ScreenHeader title="Parking" />

			<ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
				<ParkingRow favorite name="Garage A" status={50} />
				<ParkingRow name="Garage B" status={10} />
				<ParkingRow name="Garage C" status={98} />
				<ParkingRow name="Garage I" status={67} />
				<ParkingRow name="Garage J" status={24} />
			</ScrollView>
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
