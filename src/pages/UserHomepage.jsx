import NavBar from '../components/NavBar';
import MicroView from '../components/MicroView';
import DirectMessage from '../components/DirectMessage';
import './UserHomepage.css';

function UserHomepage() {
    return (
        <div>
            <NavBar />
            <div className="homepage-container">
                <MicroView />
                <DirectMessage />
            </div>
        </div>
    );
}

export default UserHomepage;
