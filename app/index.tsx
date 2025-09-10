import Tarjeta from "@/components/tarjeta";
import { View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Tarjeta texto="Tarejeta 1" />
      <Tarjeta texto="Tarejeta 2" />
      <Tarjeta texto="Tarejeta 3" />
    </View>
  );
}
