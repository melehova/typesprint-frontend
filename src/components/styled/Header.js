import styled from 'styled-components';
import { colors } from '../../assets/colors';
import { buttonFont, logoFont } from '../../assets/fonts';
import { Link } from 'react-router-dom';

export const StyledHeader = styled.header`
display: flex;
flex-direction: row;
justify-content: space-evenly;
align-items: center;
padding: 1rem;

width: 100%;
height: 2rem;

background: #FFFFFF;

& button.sign-in {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 0.5rem 1rem;

    background: ${colors.primary};
    border-radius: 10px;
    ${buttonFont}
}
`;

export const Logo = styled.div`
${logoFont}
color: ${colors.black};
`;

export const NavUl = styled.ul`
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 16px;
`;

export const StyledLink = styled(Link)`
display: flex;
flex-direction: row;
justify-content: center;
align-items: center;
padding: 0.5rem 1rem;

border-radius: 10px;
${buttonFont}
color: ${colors.black};

&:hover {
    background: ${colors.white};
    color: ${colors.primary};
}
`;

export const Profile = styled.div`
display: flex;
flex-direction: row;
align-items: center;
padding: 0px;
gap: 12px;
isolation: isolate;

border-radius: 10px;
height: 100%;
position: relative;
cursor: pointer;

& .name {
    padding: 0.5rem 1rem;
    border-radius: 10px;
    ${buttonFont}
    color: ${colors.primary};
}

& img {
    height: 150%;
    border-radius: 10px;
}

& .profile-dropdown {
    color: ${colors.black};
}

& ul {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    padding: 0.5rem;
    gap: 10px;
    
    position: absolute;
    right: 0;
    top: 100%;
    
    background: #FFFFFF;
   
    box-shadow: 0px 0px 100px rgba(0, 0, 0, 0.2);
    border-radius: 10px;
}

& button {
    padding: 0.5rem 1rem;
    ${buttonFont}
    background: transparent;
    border-radius: 10px;
    color: ${colors.danger};

    &:hover {
        background: ${colors.white};
    }
}
`;