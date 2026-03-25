import axios from "axios"
import {useState, useEffect} from "react"
import Users from "./components/Users" 
import DetailedUser from "./components/DetailedUser"
import "./App.css"

const App = () => {

  const [users, setUsers] = useState([])
  const [searchedUser, setSearchedUser] = useState("")
  const [sortBy, setSortBy] = useState("name")
  const [order, setOrder] = useState("asc")
  const [selectedUser, setSelectedUser] = useState(null)

  useEffect(()=> {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setUsers(res.data))
  }, [])

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchedUser.toLowerCase())
  )

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let valA = sortBy === "name" ? a.name : a.company.name
    let valB = sortBy === "name" ? b.name : b.company.name

    return order === "asc"
      ? valA.localeCompare(valB)
      : valB.localeCompare(valA)
  })

  return (
    <div className="container">

      {selectedUser ? (
        <DetailedUser 
          user={selectedUser} 
          onBack={() => setSelectedUser(null)} 
        />
      ) : (
        <>
          <div className="controls">
            <input 
              type="search"
              placeholder="Search user..."
              value={searchedUser}
              onChange={(e) => setSearchedUser(e.target.value)}
            />

            <select onChange={(e) => setSortBy(e.target.value)}>
              <option value="name">Name</option>
              <option value="company">Company</option>
            </select>

            <select onChange={(e) => setOrder(e.target.value)}>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>

          <Users 
            users={sortedUsers} 
            onSelectUser={setSelectedUser} 
          />
        </>
      )}

    </div>
  )
}

export default App