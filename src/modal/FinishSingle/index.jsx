import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import {
    setTimerExpired,
} from '../../store/timer/slice';
const StyledFinishSingle = styled.div`
background: black;
`;

const FinishSingle = () => {
    const dispatch = useDispatch();

    const handleRestartTimer = () => {
        dispatch(setTimerExpired(false));
    }

    return (
        <StyledFinishSingle>
            <button onClick={handleRestartTimer}>Restart</button>
        </StyledFinishSingle>
    )

}

export default FinishSingle