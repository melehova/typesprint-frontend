import { Page } from "../../components/styled"
import { StyledButton, StyledRoomBlock } from "./styled"
import { H2 } from "../../components/styled"

const Room = () => {
    return (
        <Page>
            <StyledRoomBlock>
                <H2>Create your own room, invite friends and on your mark, get set, go!</H2>
                <StyledButton>Create</StyledButton>
            </StyledRoomBlock>
        </Page>
    )
}

export default Room