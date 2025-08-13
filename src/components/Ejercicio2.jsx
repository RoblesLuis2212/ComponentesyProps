import React from "react";

const SaludoModificado = (props) => {
  return (
    <section className="container bg-body-secondary py-2 mt-2 rounded">
      <h2>Ejecicio 2</h2>
      <p>{props.mensaje}</p>
    </section>
  );
};

export default SaludoModificado;
