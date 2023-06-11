import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StartPage from './components/StartPage';
import Chat from './components/Chat';
import Header from './components/Header';
import CallbackPage from './components/CallbackPage';
import './App.css'

const App = () => {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<StartPage />} />
                <Route path="/callback" element={<CallbackPage />} />
                <Route path="/room" element={<Chat />} />
            </Routes>
        </Router>
    );
};

export default App;
