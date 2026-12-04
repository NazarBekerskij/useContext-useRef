import { createContext, useState } from "react";

export const ContactContext = createContext()


export function ContactProvider({children}){
    const [filter, setFilter] = useState("")

    const [contacts, setContact] = useState([
  {
    id: 1,
    name: "Олександр Коваленко",
    number: "050-123-45-67",
  },
  {
    id: 2,
    name: "Андрій Мельник",
    number: "067-234-56-78",
  },
  {
    id: 3,
    name: "Максим Бондар",
    number: "093-345-67-89",
  },
  {
    id: 4,
    name: "Ірина Шевченко",
    number: "063-456-78-90",
  },
  {
    id: 5,
    name: "Олена Кравчук",
    number: "098-567-89-01",
  },
])

return (
    <ContactContext.Provider value={{contacts, setContact, filter, setFilter}}>
        {children}
    </ContactContext.Provider>
)

}