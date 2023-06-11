import { useEffect } from 'react';
import axios from '../axios';
import { useDispatch } from 'react-redux';
import { setUserProfile } from '../store/userReducer';
import { useNavigate } from 'react-router-dom';

const CallbackPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await axios.get('http://localhost:8080/api/profile');
                dispatch(setUserProfile(response.data));

                navigate('/');
            } catch (error) {
                throw new Error('Profile fetch failed');
            }
        };
        fetchUserProfile();

    }, [dispatch, navigate]);

    return (
        <div>
            <h2>Callback Page</h2>
            {/* Render the rest of the page */}
        </div>
    );
};

export default CallbackPage;