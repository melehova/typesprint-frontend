import { Page } from "../../components/styled"
import { StyledButton, StyledRoomBlock } from "./styled"
import { ErrorH1, H2 } from "../../components/styled"

import { useSelector } from 'react-redux';
import { userProfileSelector } from "../../store/user/selectors";

const Room = () => {
    const authorized = useSelector(userProfileSelector)

    const handleCreateRoom = () => {
        return 1;
    }

    return (
        <Page>
            {authorized
                ?
                <StyledRoomBlock>
                    <H2>Create your own room, invite friends and on your mark, get set, go!</H2>
                    <StyledButton onClick={handleCreateRoom}>Create</StyledButton>
                </StyledRoomBlock>
                :
                <ErrorH1>
                    Sign in to be able to create rooms
                </ErrorH1>
            }
        </Page>
    )
}

export default Room