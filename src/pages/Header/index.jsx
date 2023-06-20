import { useSelector } from 'react-redux';
import { Fragment, useState } from 'react';
import { StyledLink, StyledHeader, Logo, NavUl, Profile, SignIn, StyledName, StyledImg, StyledUl, SignOut } from './styled';
import { userProfileSelector } from '../../store/user/selectors';

const Header = () => {
    const handleSignIn = async () => {
        window.location.href = 'http://localhost:8080/api/login';
    };

    const handleSignOut = async () => {
        window.location.href = 'http://localhost:8080/api/logout'
    }
    const authorized = useSelector(userProfileSelector);
    const { name, photo } = authorized || {};
    const [dropdown, toggleDropdown] = useState(false);

    const toggleDropdownHandler = () => {
        toggleDropdown(!dropdown);
    }

    return (
        <StyledHeader>
            <Logo>Type Sprint</Logo>
            {authorized ?
                <Fragment>
                    <nav>
                        <NavUl>
                            <li>
                                <StyledLink to="/">Home</StyledLink>
                            </li>
                            {/* <li>
                                <StyledLink to="/room">Chat Room</StyledLink>
                            </li> */}
                            <li>
                                <StyledLink to="/room">Room</StyledLink>
                            </li>
                        </NavUl>
                    </nav>
                    <Profile onClick={toggleDropdownHandler}>
                        <StyledName>{name}</StyledName>
                        <StyledImg src={photo} />
                        {dropdown &&
                            <StyledUl>
                                <li>
                                    <SignOut onClick={handleSignOut}>Sign Out</SignOut>
                                </li>
                            </StyledUl>
                        }
                    </Profile>
                </Fragment> :
                <SignIn onClick={handleSignIn}>Sign In</SignIn>
            }

        </StyledHeader>

    );
};

export default Header;