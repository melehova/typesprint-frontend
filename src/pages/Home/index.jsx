import { useSelector } from 'react-redux';

import TypingBlock from '../../components/TypingBlock/Single';
import { H1, H3 } from '../../components/styled';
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
                <H3>Compete with your friends, track more stats, and top the leaderboard.</H3>
            }
            <TypingBlock />
            <StatisticsBlock />
            {timerExpired && <FinishSingle />}

        </Page>
    );
};

export default Home;