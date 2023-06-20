import { useEffect } from 'react';
import axios from '../axios';
import { useDispatch } from 'react-redux';
import { setUserProfile,clearUserProfile } from '../store/userReducer';
import { useNavigate } from 'react-router-dom';
import { clearTimerSlice } from '../store/timerReducer';

const CallbackPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const response = await axios.get('http://localhost:8080/api/profile');
                dispatch(setUserProfile(response.data));
            } catch (error) {
                if (error.response.status === 401) {
                    dispatch(clearUserProfile());
                    dispatch(clearTimerSlice());
                }
                throw new Error('Profile fetch failed');
            } finally {
                navigate('/');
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