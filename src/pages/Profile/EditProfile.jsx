import { useState } from "react";
import AvatarUploader from "../../component/profile/AvatarUploader";
import { useContext } from "react";
import { ProfileContext } from "../../context/ProfileContext";

export default function EditProfile() {
  const { profile, setProfile } = useContext(ProfileContext);

  const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bio);
  

 

  function handleSubmit(e) {
    e.preventDefault();

    setProfile({
      ...profile,
      username,
      bio
    });
  }

  return (
    <div className="max-w-2xl mx-auto p-8">

      <h1 className="text-2xl font-semibold mb-6">
        Edit Profile
      </h1>

      {/* Avatar uploader */}
      <AvatarUploader />

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">

        {/* Username */}
        <div>
          <label className="block mb-2">Username</label>

          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border rounded-lg p-2"
          />
        </div>

        {/* Bio */}
        <div>
          <label className="block mb-2">Bio</label>

          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Save Changes
        </button>

      </form>

    </div>
  );
}