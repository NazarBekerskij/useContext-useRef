import { useContext } from "react";
import { ContactContext } from "../context/ContactContext";

function SearchBox() {
  const { filter, setFilter } = useContext(ContactContext);

  const handleChange = (e) => {
    setFilter(e.target.value);
  };

  return (
    <input
      onChange={handleChange}
      value={filter}
      type="text"
      placeholder="search name"
    />
  );
}

export default SearchBox;
