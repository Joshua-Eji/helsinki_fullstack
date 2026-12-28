import { useEffect, useState } from 'react'
import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchText, setSearchText] = useState('')
  
  //fetch all persons
  useEffect(() => {
    personService
      .getAll()
      .then(response => setPersons(response.data))
  }, [])

  //add a new person
  const addNewName = (event) => {
    event.preventDefault()
    const name = newName.trim()
    const number = newNumber.trim()
    const newPerson = { name, number }
    const existingPerson = persons.find(person => person.name === name)
    //creating a representation of the object, person.
    //const usedName = persons.some(person => person.name === name)

    if (existingPerson) {
      const updatedPerson = { ...existingPerson, number}
      const confirmed = window.confirm(`${existingPerson.name} is already added to phonebook, replace the old number with a new one?`)
      
      if(confirmed) {
      personService.update(existingPerson.id, updatedPerson)
      .then((response) => {
        setPersons((old) => 
          old.map(person => person.id === existingPerson.id ? response.data : person  )
        )
        setNewName('')
        setNewNumber('')
      })
      .catch(error => {
        console.log('Error updating contact:', error)
        alert('Failed to save contact to the server')
        }
      )
    
    }
      return
    }
    personService
    .create(newPerson)
    .then(response => {
      setPersons(persons.concat(response.data))
      setNewName('')
      setNewNumber('')
    })
    .catch(error => {
      console.log('Error adding contact:', error)
      alert('Failed to save contact to the server')
    })
    //setPersons(persons.concat({name, number}))
  }

  //delete a person
  const deletePerson = (id) => {
    const confirmed = window.confirm('Want to delete this user?')

    if (confirmed) {
      personService
      .remove(id)
      .then( () => {
        setPersons(persons
          .filter(person => person.id !== id)
        )
      }
    )
  }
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
        onDelete={deletePerson}
      />
    </div>
  )
}

export default App