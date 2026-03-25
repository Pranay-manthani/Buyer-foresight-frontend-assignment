import "./DetailedUser.css"

const DetailedUser = ({user, onBack}) => {
    return (
        <div className="detail-container">
            <button className="back-btn" onClick={onBack}>Back</button>

            <h2>{user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Company:</strong> {user.company.name}</p>
            <p><strong>Website:</strong> {user.website}</p>
        </div>
    )
}

export default DetailedUser