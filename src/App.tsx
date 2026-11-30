import "./reset.css";
import "./App.css";
import { Scene } from "./Scene";

export default function App() {
  return (
    <main class="stage">
      <h1 class="sr-only">Maple Code</h1>
      <img class="backdrop" src="/backdrop-desktop.png" alt="" />
      <Scene />
    </main>
  );
}
