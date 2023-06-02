import React, { useEffect } from 'react';
import axios from 'axios';

const CallbackPage = () => {
    useEffect(() => {
        // Extract the code parameter from the URL
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');

        // Send a request to your server to exchange the code for an access token
        // You can use the axios library or any other method of making an HTTP request
        // Replace 'http://localhost:8080' with your server's URL
        axios
            .post('http://localhost:8080/token', { code })
            .then((response) => {
                // Store the access token in local storage or session storage
                const accessToken = response.data.access_token;
                localStorage.setItem('accessToken', accessToken);

                // Redirect the user back to the page where they can create a room
                window.location.href = '/create-room'; // Replace with your desired URL
            })
            .catch((error) => {
                console.error('Error exchanging code for access token:', error);
            });
    }, []);

    return <div>Loading...</div>;
};

export default CallbackPage;