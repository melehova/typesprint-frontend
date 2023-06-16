import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    setTimeLeft,
    clearTimeLeft,
    setTimerExpired,
    setTimerStarted,
} from '../store/timerReducer';
import { StyledTimer, StyledTime, StyledSVG } from './styled/Timer';
import svgEllipseArc from '../utils/genSvg'

const Timer = () => {

    const dispatch = useDispatch();
    const { timeLeft, /*timerExpired,*/ timerStarted, timerDuration } = useSelector((state) => state.timer);
    const [timerSize, setTimerSize] = useState(null);
    const strokeWidth = 7;

    const timerRef = useRef(null);

    useEffect(() => {
        const timerElement = timerRef.current;
        const computedStyles = window.getComputedStyle(timerElement);
        setTimerSize(+computedStyles.getPropertyValue('height').slice(0, -2));
    }, []);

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
            }, timerDuration / 1000);
        }

        // Clean up the interval when the component unmounts or the timer is cleared
        return () => {
            clearInterval(timerInterval);
        };
    }, [dispatch, timerStarted, timerDuration]);

    /* {timerExpired && timeLeft === null && <div>Time is up!</div>} */

    return (
        <StyledTimer ref={timerRef}>
            <StyledTime>{Math.ceil((timeLeft === null ? timerDuration : timeLeft) / 1000)}</StyledTime>
            seconds
            {timerSize &&
                <StyledSVG strokeWidth={strokeWidth} timerSize={timerSize} >
                    <path
                        d={svgEllipseArc(timerSize,
                            timeLeft ? timeLeft * 360 / timerDuration : 359.99999,
                            strokeWidth)}
                        strokeLinecap="round"
                        strokeLinejoin="round"></path>
                </StyledSVG>
            }
        </StyledTimer>
    )
}

export default Timer;