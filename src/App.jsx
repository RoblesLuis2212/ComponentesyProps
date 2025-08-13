import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Saludo from "./components/Ejercicio1";
import SaludoModificado from "./components/Ejercicio2";
import ComponentState from "./components/Ejercicio3";

function App() {
  return (
    <>
      <main className="container my-5">
        <Saludo />
        <SaludoModificado mensaje="Hello my friend" />
        <ComponentState mensaje="Hello my friend" />
      </main>
    </>
  );
}

export default App;
