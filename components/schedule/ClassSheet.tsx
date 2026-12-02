// this is the sheet that comes up when you tap a class on the schedule page
// basically the same as the next class sheet on the home page
// just copying most things over since i am lazy and in a rush! xD

import { StyleSheet, View } from "react-native";
import { Spacing } from "../../constants/spacing";
import buildings from "../../data/buildings.json";
import { openMaps } from "../../services/openMaps";
import { Place } from "../../services/placeSearch";
import { Class } from "../../types/Class";
import BottomSheet from "../ui/BottomSheet";
import Button from "../ui/buttons/Button";
import ClassSummary from "./helpers/ClassSummary";

type ClassSheetProps = {
	item: Class;
	onClose: () => void;
};

// find the building of the class in the json
function findBuilding(code: string) {
	return (buildings as Place[]).find((b) => b.code === code) ?? null;
}

export default function ClassSheet({ item, onClose }: ClassSheetProps) {
	return (
		<BottomSheet title={item.course_code} onClose={onClose}>
			<ClassSummary courseCode={item.course_code} meetings={item.meetings} showTag={false} />
			<View style={styles.buttonContainer}>
				<Button
					variant="secondary"
					label="Indoor Map"
					icon="map-outline"
					onPress={() =>
						alert(
							"Indoor Map is coming soon. It will show a floor plan of the building with your classroom marked.",
						)
					}
				/>
				<Button
					variant="primary"
					label="Navigate"
					icon="navigate-outline"
					onPress={() => {
						// head to the building of the first meeting
						const place = findBuilding(item.meetings[0]?.building);
						// this place DNE, give user alert (this shouldn't happen but just in case...)
						if (!place) {
							alert("Location not found for this class.");
							return;
						}
						// else open the map with the location
						openMaps(place.latitude, place.longitude);
					}}
				/>
			</View>
		</BottomSheet>
	);
}

const styles = StyleSheet.create({
	buttonContainer: {
		flexDirection: "row",
		alignItems: "center",
		gap: Spacing.md,
		paddingTop: Spacing.base,
	},
});
