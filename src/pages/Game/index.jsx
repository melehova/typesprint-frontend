import TypingBlock from "../../components/TypingBlock/Multiplayer";
import StatisticsBlock from "../../components/StatisticsBlock";
import { Page } from "../../components/styled";
import { useSelector } from "react-redux";
import { timerExpiredSelector } from "../../store/timer/selectors";
import GameDashboard from "../../components/GameDashboard";

const Game = () => {
    const timerExpired = useSelector(timerExpiredSelector);

    return (
        <Page>
            <GameDashboard />
            <TypingBlock />
            <StatisticsBlock />
            {timerExpired && <p>vse</p>}
        </Page>
    )
}

export default Game