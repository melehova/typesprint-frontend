import { Page } from '../../components/styled'
import { StyledRoomBlock, StyledRowBlock, StyledUrl, StyledCopyIcon } from './styled'
import { ErrorH1, H2, H3 } from '../../components/styled'

import { useDispatch, useSelector } from 'react-redux';
import { userProfileSelector } from '../../store/user/selectors';
import { roomIdSelector } from '../../store/room/selectors';
import { useState } from 'react';
import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { addNotificationWithTimeout } from '../../store/notifications/thunk';

const Room = () => {
    const authorized = useSelector(userProfileSelector);
    const roomId = useSelector(roomIdSelector);
    const baseUrl = window.location.href.split('/').slice(0, -1).join('/');
    const [url, setUrl] = useState('');

    const dispatch = useDispatch();

    const handleCopyLink = () => {
        navigator.clipboard.writeText(baseUrl)
            .then(() => {
                dispatch(addNotificationWithTimeout({ type: 'success', message: 'Link copied to clipboard!' }));
            })
            .catch(() => {
                dispatch(addNotificationWithTimeout({ type: 'fail', message: 'Copying failed:(' }));
            })
    }

    useEffect(() => {
        setUrl([baseUrl, roomId].join('/'));
    }, [roomId, setUrl, baseUrl]);

    return (
        <Page>
            {!roomId && (
                <Navigate to="/room" />
            )}
            {authorized
                ?
                <StyledRoomBlock>
                    <H2>Room</H2>
                    <H3>Invite friends by this link</H3>
                    <StyledRowBlock>
                        <StyledUrl>{url}</StyledUrl>
                        <StyledCopyIcon onClick={handleCopyLink} />
                    </StyledRowBlock>
                </StyledRoomBlock>
                :
                <ErrorH1>
                    Sign in to be able to join rooms
                </ErrorH1>
            }
        </Page>
    )
}

export default Room