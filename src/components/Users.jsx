import "./Users.css"

const Users = ({users, onSelectUser}) => {
    return (
        <div className="user-cards">
            {users.map(user => (
                <ul 
                    className="card" 
                    key={user.id}
                    onClick={() => onSelectUser(user)}
                >
                    <li><span className="category">Name:</span> {user.name}</li>
                    <li><span className="category">Email:</span> {user.email}</li>
                    <li><span className="category">Phone:</span> {user.phone}</li>
                    <li><span className="category">Company:</span> {user.company.name}</li>
                </ul>
            ))}
        </div>
    )
}

export default Users