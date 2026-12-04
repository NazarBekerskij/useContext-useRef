import { useContext } from "react"
import { ContactContext } from "../context/ContactContext"

function ContactItem ({contact}) {
    const {contacts, setContact} = useContext(ContactContext)

    const handleDelete = (contactId) => {
        const updateContacts = contacts.filter(item => item.id !== contactId)

        setContact(updateContacts)
    }

    return (
        <li>
            <p>{contact.name}</p>
            <p>{contact.number}</p>
            <button onClick={() => handleDelete(contact.id)} type="button">Delete</button>
        </li>
    )
}


export default ContactItem