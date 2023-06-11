import { useSelector } from 'react-redux';
// import axios from 'axios';

const handleLogin = async () => {
    window.location.href = 'http://localhost:8080/api/login';
};

const StartPage = () => {
    const authorized = useSelector(state => state.user.userProfile);
    console.log(authorized);

    return (
        <div>
            {authorized && <p>{
                <>
                    <span>{authorized.name}</span>
                    <img src={authorized.photo}></img>
                </>
            }</p>}
            <h1>Unauthorized Access</h1>
            <p>You are not authorized to access this page. Please log in to continue.</p>
            {/* You can add a login button or a link to your login page */}
            <button onClick={handleLogin}>Login</button>
        </div>
    );
};

export default StartPage;