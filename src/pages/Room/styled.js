import styled from 'styled-components';
import { buttonFont } from '../../assets/fonts';
import { colors } from '../../assets/colors';
import { Board } from '../../components/styled';

export const StyledButton = styled.button`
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

export const StyledRoomBlock = styled(Board)`
padding: 2rem 4rem; 
margin: 5rem;
width: 70%;
justify-content: space-between;
gap: 1rem;
`;