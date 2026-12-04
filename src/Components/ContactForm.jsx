import { nanoid } from "nanoid";
import { useState } from "react";
import { useContext } from "react";
import { ContactContext } from "../context/ContactContext";

function ContactForm() {

  const {contacts, setContact} = useContext(ContactContext)


  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newContact = {
        id: nanoid(),
        name,
        number,
    }

    setContact([...contacts, newContact])

    setName("")
    setNumber("")
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        onChange={(evt) => setName(evt.target.value)}
        value={name}
        type="text"
        placeholder="enter your name"
      />
      <input
        onChange={(evt) => setNumber(evt.target.value)}
        value={number}
        type="text"
        placeholder="enter your number"
      />
      <button type="submit">Add contact</button>
    </form>
  );
}

export default ContactForm;
