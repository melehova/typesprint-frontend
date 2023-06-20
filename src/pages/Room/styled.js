import styled from 'styled-components';
import { buttonFont } from '../../assets/fonts';
import { colors } from '../../assets/colors';

export const Button = styled.button`
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0.5rem 1rem;

${buttonFont}
background: ${colors.secondary};
color: ${colors.white};

border-radius: 10px;
`;