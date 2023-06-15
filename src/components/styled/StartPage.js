import styled from 'styled-components';
import { colors } from '../../assets/colors';
import { sloganFont, subSloganFont } from '../../assets/fonts';

export const Page = styled.div`
padding: auto 0;
display: flex;
flex-direction: column;
align-items: center;
`;

export const H1 = styled.h1`
${sloganFont}
color: ${colors.primary};
`;

export const H2 = styled.h2`
${subSloganFont}
color: ${colors.black};
`;