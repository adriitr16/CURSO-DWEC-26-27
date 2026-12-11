import Contador from "./components/Contador";

function App() {
  return (
    <>
      <Contador room={"A15"} capacity={29} />
      <Contador room={"A10"} capacity={34} />
    </>
  );
}

export default App;
