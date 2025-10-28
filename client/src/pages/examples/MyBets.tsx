import MyBets from "../MyBets";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function MyBetsExample() {
  return (
    <ThemeProvider>
      <MyBets />
    </ThemeProvider>
  );
}
