import "./reset.css";
import "./App.css";
import { DesktopScene, MobileScene } from "./Scene";

export default function App() {
  return (
    <main>
      <DesktopScene />
      <MobileScene />
    </main>
  );
}
