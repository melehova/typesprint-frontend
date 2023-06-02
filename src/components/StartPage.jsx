// import React from 'react';

const handleLogin = () => {
    window.location.href = 'http://localhost:8080/login'; // Replace with your authentication URL
  };

const StartPage = () => {
  return (
    <div>
      <h1>Unauthorized Access</h1>
      <p>You are not authorized to access this page. Please log in to continue.</p>
      {/* You can add a login button or a link to your login page */}
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default StartPage;