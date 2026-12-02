import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../../constants/colors";
import { Fonts } from "../../constants/fonts";
import { Sizing } from "../../constants/sizing";
import { Spacing } from "../../constants/spacing";
import { Typography } from "../../constants/typography";

type ParkingRowProps = {
	name?: string;
	status?: number;
	favorite?: boolean;
};

export default function ParkingRow({ name, status, favorite = false }: ParkingRowProps) {
	// green if there's room
	// orange-ish if it's kinda full
	// red if it's nearly full
	const dotColor =
		status === undefined
			? Colors.textSecondary
			: status < 50
				? Colors.success
				: status < 85
					? Colors.warning
					: Colors.error;

	return (
		<View style={[styles.card, favorite && styles.favorite]}>
			<Ionicons
				name={favorite ? "star" : "car-outline"}
				size={Sizing.iconLarge}
				color={Colors.black}
			/>
			<View style={styles.info}>
				<Text style={styles.name}>{name}</Text>
				<View style={styles.status}>
					<Ionicons name="ellipse" size={Sizing.iconSmall} color={dotColor} />
					<Text style={styles.statusText}>{status?.toString()}% Full</Text>
				</View>
			</View>
			<Ionicons name="chevron-forward" size={Sizing.iconMed} color={Colors.textSecondary} />
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		flexDirection: "row",
		alignItems: "center",
		backgroundColor: Colors.white,
		borderRadius: Sizing.radiusLarge,
		borderColor: Colors.border,
		borderWidth: Sizing.borderThin,
		padding: Spacing.base,
		gap: Spacing.md,
	},

	favorite: {
		backgroundColor: Colors.primary,
		borderColor: Colors.primary,
	},

	info: {
		flex: 1,
		gap: Spacing.xs,
	},

	name: {
		fontFamily: Fonts.semibold,
		fontSize: Typography.body,
		color: Colors.text,
	},

	status: {
		flexDirection: "row",
		alignItems: "center",
		gap: Spacing.xs,
	},

	statusText: {
		fontFamily: Fonts.regular,
		fontSize: Typography.secondary,
		color: Colors.textSecondary,
	},
});
