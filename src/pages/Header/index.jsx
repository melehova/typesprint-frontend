import { useSelector } from 'react-redux';
import { Fragment, useState } from 'react';
import { StyledLink, StyledHeader, Logo, NavUl, Profile } from './styled';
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
                        <div className='name'>{name}</div>
                        <img src={photo} />
                        {dropdown &&
                            <ul>
                                <li>
                                    <button onClick={handleSignOut}>Sign Out</button>
                                </li>
                            </ul>
                        }
                    </Profile>
                </Fragment> :
                <button className='sign-in' onClick={handleSignIn}>Sign In</button>
            }

        </StyledHeader>

    );
};

export default Header;