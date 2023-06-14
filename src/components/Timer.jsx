import styled from 'styled-components';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    setTimeLeft,
    clearTimeLeft,
    setTimerExpired,
    setTimerStarted,
} from '../store/uiReducer';

const StyledTimer = styled.div`
background: black;
`;

const Timer = () => {

    const dispatch = useDispatch();
    const timeLeft = useSelector((state) => state.ui.timeLeft);
    const timerExpired = useSelector((state) => state.ui.timerExpired);
    const timerStarted = useSelector((state) => state.ui.timerStarted);

    const timerDuration = 5 * 1000;

    useEffect(() => {
        let timerInterval;

        if (timerStarted) {
            // Calculate the initial time left
            const initialTimeLeft = Math.max(timerDuration - (Date.now() - timerStarted), 0);

            // Update the timeLeft in the store
            dispatch(setTimeLeft(initialTimeLeft));

            // Start the interval to update timeLeft every second
            timerInterval = setInterval(() => {
                const remainingTime = Math.max(timerDuration - (Date.now() - timerStarted), 0);

                // Update the timeLeft in the store
                dispatch(setTimeLeft(remainingTime));

                // Check if the time has expired
                if (remainingTime === 0) {
                    // Time is up, perform necessary actions
                    dispatch(setTimerExpired(true));
                    dispatch(clearTimeLeft());
                    dispatch(setTimerStarted(false));
                    clearInterval(timerInterval);
                }
            }, 1000);
        }

        // Clean up the interval when the component unmounts or the timer is cleared
        return () => {
            clearInterval(timerInterval);
        };
    }, [dispatch, timerStarted, timerDuration]);

    return (
        <StyledTimer>
            {timerExpired  && timeLeft === null && <div>Time is up!</div>}
            {timeLeft !== null && <div>Time Left: {Math.ceil(timeLeft / 1000)} seconds</div>}
            60 seconds
        </StyledTimer>
    )
}

export default Timer;