
const OnlineUsers = ({ users }) => {
    return (
        <div className="online-section">
            <h3>Online Members</h3>

            {users.length === 0 && (
                <p>No members online</p>
            )}

            {users.map(user => (
                <div className="online-user" key={user.id}>
                    <span className="online-dot"></span>
                    <span>{user.name}</span>
                </div>
            ))}
        </div>
    );
};

export default OnlineUsers;