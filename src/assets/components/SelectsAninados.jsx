import React, { useEffect, useState } from "react";
import { SelectList } from "./SelectList";
import styles from "./selects.aninados.module.css";

const TOKEN = "pruebas";

export function SelectsAninados() {
  const [state, setState] = useState();
  const [town, setTown] = useState("");
  const [suburb, setSuburb] = useState("");

  useEffect(
    (e) => {
      setTown("");
      setSuburb("");
    },
    [state],
  );

  return (
    <div className={styles.container}>
      <h1>Prueba de funcionamiento de Selectores Anidados</h1>
      <SelectList
        title="estado"
        url={`https://api.copomex.com/query/get_estados?token=${TOKEN}`}
        handleChange={(e) => {
          setState(e.target.value);
        }}
      ></SelectList>
      {state && (
        <SelectList
          title="municipios"
          url={`https://api.copomex.com/query/get_municipio_por_estado/${state}?token=${TOKEN}`}
          handleChange={(e) => {
            setTown(e.target.value);
          }}
        ></SelectList>
      )}
      {town && (
        <SelectList
          title="colonia"
          url={`https://api.copomex.com/query/get_colonia_por_municipio/${town}?token=${TOKEN}`}
          handleChange={(e) => {
            setSuburb(e.target.value);
          }}
        ></SelectList>
      )}
      <pre>
        <code>
          {state} - {town} - {suburb}
        </code>
      </pre>
    </div>
  );
}
