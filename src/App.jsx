import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home'
import Chat from './components/Chat';
import Header from './pages/Header';
import Callback from './pages/Callback';
import './App.css'
import Room from './pages/Room';

const App = () => {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/callback' element={<Callback />} />
                <Route path='/room' element={<Room />} />
                <Route path='/chat' element={<Chat />} />
            </Routes>
        </Router>
    );
};

export default App;
