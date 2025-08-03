import "./index.css"
const headerSection = () =>{
    return (
        <div className="header_section">
            <h1 className="mainHeading">A M R U T A M</h1>
            <div>
                <ul className="unOrderList">
                    <li>Home</li>
                    <li>Find Doctors</li>
                    <li>About Us</li>
                </ul>
            </div>
            <div>
                <button className="loginButton">Login</button>
                <button className="signUpButton">Sign-Up</button>
            </div>
        </div>
    )
}

export default headerSection;