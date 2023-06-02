import { useEffect, useState } from 'react';
import io from 'socket.io-client';

const socket = io('http://localhost:8080', {
    withCredentials: true,
    transports: ['websocket']
});

const Chat = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');

    // Handle receiving new messages
    useEffect(() => {
        // Subscribe to 'message' event
        const handleMessage = (message) => {
          setMessages((prevMessages) => [...prevMessages, message]);
        };
        socket.on('message', handleMessage);
      
        // Unsubscribe from 'message' event when component is unmounted
        return () => {
          socket.off('message', handleMessage);
        };
      }, []);

    // Handle sending messages
    const sendMessage = (e) => {
        e.preventDefault();
        if (input) {
            socket.emit('message', input);
            setInput('');
            setMessages((prevMessages) => [...prevMessages, input]);
        }
    };

    return (
        <div>
            <h1>Chat Room</h1>
            <div>
                {messages.map((message, index) => (
                    <p key={index}>{message}</p>
                ))}
            </div>
            <form onSubmit={sendMessage}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit">Send</button>
            </form>
        </div>
    );
};

export default Chat;