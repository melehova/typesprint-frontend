import { useSelector } from 'react-redux';

import TypingBlock from '../../components/TypingBlock';
import { H1 } from './styled';
import { H2 } from '../../components/styled';
import { Page } from '../../components/styled';
import FinishSingle from '../../modal/FinishSingle';
import StatisticsBlock from '../../components/StatisticsBlock'

import { timerExpiredSelector } from '../../store/timer/selectors';
import { userProfileSelector } from '../../store/user/selectors';

const Home = () => {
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

export default Home;