
const ActivityFeed = ({ activities }) => {
    return (
        <div className="activity-section">
            <h3>Recent Activities</h3>

            {activities.length === 0 && (
                <p>No activities yet.</p>
            )}

            {activities.map(activity => (
                <div className="activity-item" key={activity._id}>
                    <div className="activity-dot"></div>

                    <div>
                        <p>{activity.description}</p>

                        <small>
                            {activity.user?.name || "User"} ·{" "}
                            {new Date(activity.createdAt).toLocaleString()}
                        </small>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ActivityFeed;