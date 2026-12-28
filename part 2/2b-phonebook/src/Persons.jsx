const Persons = ({ persons, searchText, searchResult, onDelete }) => {
  return (
    <ul>
      {searchText === ''
        ? persons.map((person) => (
            <li key={person.id}>
              Name: {person.name}, Number: {person.number} <button onClick={() => {onDelete(person.id)}}>delete</button>
            </li>
          ))
        : searchResult.map((person) => (
            <li key={person.id}>
              Name: {person.name}, Number: {person.number} <button onClick={() => {onDelete(person.id)}}>delete</button>
            </li>
          ))}
    </ul>
  )
}

export default Persons