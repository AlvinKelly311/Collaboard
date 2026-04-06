import { Link } from "react-router-dom";
import { useContext } from "react";
import { ProfileContext } from "../../context/ProfileContext";

export default function Profile() {
  const { profile } = useContext(ProfileContext);
  return (
    <div className="max-w-3xl mx-auto p-8">

      <div className="flex items-center gap-6">

        {/* Avatar */}
        <div className="w-24 h-24 rounded-full bg-transparent border-2 border-gray-300"><img src={profile.avatar} /></div>

        {/* User Info */}
        <div>
          <h1 className="text-2xl font-bold">{profile.username}</h1>
          <p className="text-gray-400">{profile.bio}</p>

          <Link
            to="/profile/edit"
            className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Edit Profile
          </Link>
        </div>

      </div>

    </div>
  );
}