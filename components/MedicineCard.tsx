import { View, Text, StyleSheet } from "react-native";

type MedicineCardProps = {
  text: string;
};

export default function MedicineCard({ text }: MedicineCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.content}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    fontSize: 16,
    lineHeight: 22,
    color: "#333",
  },
});
