import { Route, Routes } from 'react-router-dom';
import './App.css';
import Homepage from './pages/Homepage';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Question from './pages/Question';
import UserHomepage from './pages/UserHomepage';
import Matches from './pages/Matches';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/question" element={<Question />} />
      <Route path="/userHomepage" element={<UserHomepage />} />
      <Route path="/matches" element={<Matches />} />
      <Route path="/profile" element={<ProfilePage />} />
    </Routes>
  );
}

export default App;
