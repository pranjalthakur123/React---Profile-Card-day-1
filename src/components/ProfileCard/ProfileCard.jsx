import './ProfileCard.css'
function ProfileCard(){
    return (
        <section className ="profile-card">
            <div className ="profile-border">
                <ul className = "profile-list">
                    <li className ="profile-item">Name: Pranjal Thakur</li>
                    <li className ="profile-item">Role: Full Stack Developer</li>
                    <li className ="profile-item">Your skills: React, JavaScript, Node.js</li>
                </ul>
                <button className = "profile-button">Contact Me</button>
            </div>

        </section>
    );
}
export default ProfileCard;