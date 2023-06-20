import TypingBlock from './TypingBlock';
import { Page, H1, H2 } from './styled/StartPage';
import { useSelector } from 'react-redux';
import FinishSingle from './FinishSingle';
import StatisticsBlock from './StatisticsBlock'

const StartPage = () => {
    const timerExpired = useSelector((state) => state.timer.timerExpired);
    const authorized = useSelector(state => state.user.userProfile);


    return (
        <Page>
            <H1>{authorized ?
                'Test your typing skills' :
                'Log in.Type.Conquer!'
            }</H1>
            {!authorized &&
                <H2>Compete with your friends, track more stats, and top the leaderboard.</H2>
            }
            <TypingBlock />
            <StatisticsBlock />
            {timerExpired && <FinishSingle />}

        </Page>
    );
};

export default StartPage;