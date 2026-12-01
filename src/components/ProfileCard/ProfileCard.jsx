import './ProfileCard.css'
function ProfileCard(props){
    return (
        <section className ="profile-card">
            <div className ="profile-border">
                <ul className = "profile-list">
                    <li className ="profile-item">Name: {props.name}</li>
                    <li className ="profile-item">Role: {props.role}</li>
                    <li className ="profile-item">Your skills: {props.skills}</li>
                </ul>
                <button className = "profile-button">Contact Me</button>
            </div>

        </section>
    );
}
export default ProfileCard;