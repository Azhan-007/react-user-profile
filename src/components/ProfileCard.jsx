import './ProfileCard.css';

function ProfileCard({ name, description, imageUrl }) {
    return (
        <div className="card">
            <div className="card-header"></div>
            <div className="card-body">
                <img
                    src={imageUrl}
                    alt={name}
                    className="profile-image"
                />
                <h2 className="name">{name}</h2>
                <p className="description">{description}</p>
                <button className="contact-button">Contact Us</button>
            </div>
        </div>
    );
}

export default ProfileCard;
