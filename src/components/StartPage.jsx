import TypingBlock from './TypingBlock';
import { Page, H1, H2 } from './styled/StartPage';
import { useSelector } from 'react-redux';
import FinishSingle from './FinishSingle';
import StatisticsBlock from './StatisticsBlock'

const StartPage = () => {
    const timerExpired = useSelector((state) => state.timer.timerExpired);

   
    return (
        <Page>
            <H1>Log in. Type. Conquer!</H1>
            <H2>Compete with your friends, track more stats, and top the leaderboard.</H2>
            <TypingBlock />
            <StatisticsBlock />
            {timerExpired && <FinishSingle/>}

        </Page>
    );
};

export default StartPage;