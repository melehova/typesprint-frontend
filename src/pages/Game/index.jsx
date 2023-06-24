import TypingBlock from "../../components/TypingBlock/Multiplayer";
import StatisticsBlock from "../../components/StatisticsBlock";
import { Page } from "../../components/styled";
import { useDispatch, useSelector } from "react-redux";
import { timerExpiredSelector } from "../../store/timer/selectors";
import GameDashboard from "../../components/GameDashboard";
import { StyledExitButton } from "./styled";
import { socket } from "../../services/socket";
import { clearRoom } from "../../store/room/slice";
import { useEffect } from "react";
import { roomIdSelector } from "../../store/room/selectors";
import { useNavigate } from "react-router-dom";

const Game = () => {
    const timerExpired = useSelector(timerExpiredSelector);
    const roomId = useSelector(roomIdSelector);

    const dispatch = useDispatch();
    const navigate= useNavigate();

    const handleLeaveRoom = () => {
        socket.disconnect();
        dispatch(clearRoom());
    }

    useEffect(() => {
        if (!roomId) {
            navigate('/room');
        }
    })
    return (
        <Page>
            <StyledExitButton onClick={handleLeaveRoom} />
            <GameDashboard />
            <TypingBlock />
            <StatisticsBlock />
            {timerExpired && <p>vse</p>}
        </Page>
    )
}

export default Game