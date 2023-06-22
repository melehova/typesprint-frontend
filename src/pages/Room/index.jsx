import { Page } from '../../components/styled'
import { StyledRoomBlock, StyledRowBlock, StyledUrl, StyledCopyIcon, StyledDangerButton } from './styled'
import { H2 } from '../../components/styled'

import { useDispatch, useSelector } from 'react-redux';
import { userProfileSelector } from '../../store/user/selectors';
import { roomIdSelector, roomMembersSelector } from '../../store/room/selectors';
import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { addNotificationWithTimeout } from '../../store/notifications/thunk';

import { socket } from '../../services/socket';
import { Fragment } from 'react';
import { setRoom,clearRoom } from '../../store/room/slice';

const Room = () => {
    const authorized = useSelector(userProfileSelector);
    const roomId = useSelector(roomIdSelector);
    const paramRoomId = useParams().roomId;
    const roomMembers = useSelector(roomMembersSelector);
    const navigate = useNavigate();

    const baseUrl = window.location.href.split('/').slice(0, -1).join('/');
    const [url, setUrl] = useState('');

    const dispatch = useDispatch();

    const handleCopyLink = () => {
        navigator.clipboard.writeText(url)
            .then(() => {
                dispatch(addNotificationWithTimeout({ type: 'success', message: 'Link copied to clipboard!' }));
            })
            .catch(() => {
                dispatch(addNotificationWithTimeout({ type: 'fail', message: 'Copying failed:(' }));
            })
    }

    const handleLeaveRoom = () => {
        dispatch(clearRoom());
    }

    useEffect(() => {
        setUrl([baseUrl, roomId].join('/'));
    }, [roomId, setUrl, baseUrl]);

    useEffect(() => {
        socket.connect();

        return () => {
            socket.disconnect();
        };
    }, [])

    useEffect(() => {
        const onConnect = () => {
            socket.emit('joinRoom', roomId || paramRoomId);
        }

        const onRoomMemberUpdate = (roomInfo) => {
            dispatch(setRoom(roomInfo));
        }

        const onAuthError = () => {
            navigate('/login');
        }

        const onInvalidRoom = () => {
            dispatch(addNotificationWithTimeout({ type: 'fail', message: 'This room does not exist' }))
            navigate('/room');
        }

        if (roomId && paramRoomId) {
            navigate('/room/u');
        }

        socket.on('connect', onConnect);
        socket.on('roomMembersUpdate', onRoomMemberUpdate);
        socket.on('authError', onAuthError);
        socket.on('invalidRoom', onInvalidRoom);

        return () => {
            socket.off('connect', onConnect);
            socket.off('roomMembersUpdate', onRoomMemberUpdate);
            socket.off('authError', onAuthError);

        }
    }, [dispatch, roomId, paramRoomId, navigate])

    useEffect(() => {
        if (!roomId && !paramRoomId) {
            navigate('/room');
        }
        if (roomId && paramRoomId) {
            navigate('/room/u');
            dispatch(addNotificationWithTimeout({ type: 'info', message: 'You can only have 1 room at a time' }));
        }
        if (!authorized) {
            navigate('/login');
            dispatch(addNotificationWithTimeout({ type: 'info', message: 'Sign in to be able to join rooms' }));
        }
    }, [authorized, dispatch, navigate, paramRoomId, roomId]);


    return (
        <Page>
            <StyledRoomBlock>
                <H2>Room</H2>
                <StyledRowBlock>
                    <StyledUrl>{url}</StyledUrl>
                    <StyledCopyIcon onClick={handleCopyLink} />
                </StyledRowBlock>

                {roomMembers.length &&
                    <Fragment>
                        <H2>Members</H2>
                        <ul>
                            {roomMembers.map(({ name, userId }) => (
                                <li key={userId} style={{ color: 'black' }}>{name}</li>
                            ))}
                        </ul>
                    </Fragment>
                }
                <StyledDangerButton onClick={handleLeaveRoom}>Leave Room</StyledDangerButton>

            </StyledRoomBlock>
        </Page>
    )
}

export default Room