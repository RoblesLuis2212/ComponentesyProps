import { useState } from "react";

const ComponentState = (props) => {
  //Logica del componente
  const [texto, setTexto] = useState("");

  const mostrarTexto = () => {
    setTexto("(from changed state)!");
  };
  return (
    //Maqueteado del componente
    <section className="container bg-body-secondary py-2 mt-2 rounded">
      <h2>Ejercicio 3</h2>
      <h4>
        {props.mensaje} {texto}
      </h4>
      <button className="btn btn-primary" onClick={mostrarTexto}>
        Hazme Click!
      </button>
    </section>
  );
};

export default ComponentState;
