import { Page } from '../../components/styled'
import { StyledRoomBlock, StyledRowBlock, StyledUrl, StyledCopyIcon } from './styled'
import { H2 } from '../../components/styled'

import { useDispatch, useSelector } from 'react-redux';
import { userProfileSelector } from '../../store/user/selectors';
import { roomIdSelector, roomMembersSelector } from '../../store/room/selectors';
import { useState } from 'react';
import { useEffect } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { addNotificationWithTimeout } from '../../store/notifications/thunk';

import { socket } from '../../services/socket';
import { Fragment } from 'react';
import { setRoom } from '../../store/room/slice';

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
        if (!authorized) {
            dispatch(addNotificationWithTimeout({ type: 'info', message: 'Sign in to be able to join rooms' }));
        }
    }, [authorized, dispatch])

    useEffect(() => {
        const onConnect = () => {
            if (paramRoomId) {
                socket.emit('joinRoom', paramRoomId);
            } else {
                socket.emit('createRoom', roomId);
            }
        }

        const onRoomCreated = (roomInfo) => {
            dispatch(setRoom(roomInfo));
        }

        const onRoomJoined = (roomInfo) => {
            console.log('room joined');
            dispatch(setRoom(roomInfo));
        }

        if (roomId && paramRoomId) {
            navigate('/room/u');
        }

        socket.on('connect', onConnect);
        socket.on('roomCreated', onRoomCreated);
        socket.on('roomJoined', onRoomJoined);

        return () => {
            socket.off('connect', onConnect);
            socket.off('roomCreated', onRoomCreated);
            socket.off('roomJoined', onRoomJoined);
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
    }, []);


    return (
        <Page>
            {authorized
                ?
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

                </StyledRoomBlock>
                :
                <Navigate to='/' />
            }
        </Page>
    )
}

export default Room