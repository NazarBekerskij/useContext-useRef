import './App.css'

import ContactForm from './Components/ContactForm'
import ContactList from './Components/ContactList'
import SearchBox from './Components/SearchBox'
import { ContactProvider } from './context/ContactContext'

function App() {
 

  return(
    <div>
      <ContactProvider>
      <h1>Book Contacts</h1>
      <ContactForm/>
      <SearchBox/>
      <ContactList/>
      </ContactProvider>
    </div>
  )
}

export default App
