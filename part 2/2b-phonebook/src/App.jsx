import { useEffect, useState } from 'react'
import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'
import axios from 'axios'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchText, setSearchText] = useState('')
  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => setPersons(response.data))
  }, [])

  const addNewName = (event) => {
    event.preventDefault()
    const name = newName.trim()
    const number = newNumber.trim()
    const usedName = persons.some(person => person.name === name)
    usedName ? alert(`This name: ${name} is already used`) : setPersons(persons.concat({name, number}))

    setNewName(usedName ? name : '')
    setNewNumber('')
  }

  const searchResult = persons.filter(person => person.name.toLowerCase().includes(searchText.trim().toLowerCase()))


  return (
    <div>
      <h2>Phonebook</h2>
      <Filter
        searchText={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      <h2>Add a new</h2>
      <PersonForm
        newName={newName}
        newNumber={newNumber}
        onNewNameChange={(event) => setNewName(event.target.value)}
        onNewNumberChange={(event) => setNewNumber(event.target.value)}
        addNewName={addNewName}
      />

      <h2>Numbers</h2>
      <Persons
        persons={persons}
        searchText={searchText}
        searchResult={searchResult}
      />
    </div>
  )
}

export default App