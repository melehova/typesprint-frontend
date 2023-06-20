import TypingBlock from './TypingBlock';
import { Page, H1, H2 } from './styled/StartPage';
import { useSelector } from 'react-redux';
import FinishSingle from './FinishSingle';
import StatisticsBlock from './StatisticsBlock'
import { timerExpiredSelector } from '../store/timer/selectors';
import { userProfileSelector } from '../store/user/selectors';

const StartPage = () => {
    const timerExpired = useSelector(timerExpiredSelector);
    const authorized = useSelector(userProfileSelector);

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