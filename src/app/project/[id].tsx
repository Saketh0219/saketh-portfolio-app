import { useLocalSearchParams } from "expo-router";
import { DentomateScreen } from "@/screens/projects/DentomateScreen";
import { FireExtScreen } from "@/screens/projects/FireExtScreen";
import { LoveMyLottoScreen } from "@/screens/projects/LoveMyLottoScreen";
import { BitcScreen } from "@/screens/projects/BitcScreen";

export default function ProjectDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();

  switch (id) {
    case "1":
      return <DentomateScreen />;
    case "2":
      return <FireExtScreen />;
    case "3":
      return <LoveMyLottoScreen />;
    case "4":
      return <BitcScreen />;
    default:
      return <DentomateScreen />;
  }
}
