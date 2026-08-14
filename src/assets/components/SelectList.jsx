import { useFetch } from "../hooks/useFetch";
import { Loader } from "./Loader";

export function SelectList({ title, url, handleChange }) {
  const { data, error, loading } = useFetch(url);

  if (error) {
    return (
      <p>
        Error {`${error.status}`}: {error.statusText}
      </p>
    );
  }

  if (!data) return null;

  let label = title.charAt(0).toUpperCase() + title.slice(1);
  let options = data.response[title];

  return (
    <>
      <label htmlFor={`select-${title}`}>{title}</label>
      {loading && <Loader></Loader>}
      <select
        name={`select-${title}`}
        id={`select-${title}`}
        onChange={handleChange}
      >
        <option value="">Elige un {label}</option>
        {options.map((el) => (
          <option key={el} value={el}>
            {el}
          </option>
        ))}
      </select>
    </>
  );
}
