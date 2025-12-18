
import ColorChanger from "./components/ColorChanger";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <ColorChanger
        title="Выберите цвет фона"
        colors={["red", "green", "blue", "yellow", "pink"]}
      />
    </div>
  );
}

export default App;
