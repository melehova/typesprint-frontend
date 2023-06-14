import styled from 'styled-components';

import TypingBlock from './TypingBlock';
import { sloganFont, subSloganFont } from '../assets/fonts';
import { colors } from '../assets/colors';
import Timer from './Timer';

const Page = styled.div`
padding: 3rem 0;
`;

const H1 = styled.h1`
${sloganFont}
color: ${colors.primary};
`;

const H2 = styled.h2`
${subSloganFont}
color: ${colors.black};
`;

const StartPage = () => {
   
    return (
        <Page>
            <H1>Log in. Type. Conquer!</H1>
            <H2>Compete with your friends, track more stats, and top the leaderboard.</H2>
            <TypingBlock />
            <Timer/>
        </Page>
    );
};

export default StartPage;