import { useContext } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { ThemeContext } from '../styles/ThemeContext';

const StyledHeader = styled.header`
  background-color: ${({ theme }) => theme.backgroundColor};
  color: ${({ theme }) => theme.textColor};
  padding: 10px;
`;

const StyledNav = styled.nav`
  ul {
    display: flex;
    list-style: none;
    padding: 0;

    li {
      margin-right: 10px;

      a {
        text-decoration: none;
        color: ${({ theme }) => theme.linkColor};
        transition: color 0.3s;

        &:hover {
          color: ${({ theme }) => theme.linkHoverColor};
        }
      }
    }
  }
`;

const Header = () => {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <StyledHeader>
      <StyledNav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/room">Chat Room</Link>
          </li>
        </ul>
      </StyledNav>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </StyledHeader>
  );
};

export default Header;