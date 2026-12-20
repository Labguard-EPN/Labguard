import { useState } from 'react';
import ProfileCard from '../../components/dashboard/ProfileCard';
import ProfileForm from '../../components/dashboard/ProfileForm';
import { getSessionUser, saveSessionUser } from '../../utils/session';

function ProfilePage() {
  const [user, setUser] = useState(getSessionUser());

  const handleSave = (values) => {
    const next = { ...user, ...values };
    setUser(next);
    saveSessionUser(next);
  };

  return (
    <div className="profile-layout">
      <ProfileCard user={user} />
      <ProfileForm user={user} onCancel={() => {}} onSave={handleSave} />
    </div>
  );
}

export default ProfilePage;
