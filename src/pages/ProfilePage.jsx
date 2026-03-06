import ProfileLayout from '../components/ProfileLayout';

function ProfilePage() {
    return (
        <ProfileLayout
            profile={{
                name: "Bousso",
                university: "University of Nevada, Reno",
                aboutMe: "Hello, looking for a nice and cozy roommate that likes plants.",
                url: ""
            }}
        />
    );
}

export default ProfilePage;
