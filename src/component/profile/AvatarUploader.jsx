import { useContext } from "react";
import { ProfileContext } from "../../context/ProfileContext";

export default function AvatarUploader() {

  const { profile, setProfile } = useContext(ProfileContext);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    setProfile({
      ...profile,
      avatar: imageUrl
    });
  }

  return (
    <div className="flex flex-col items-center gap-4 mb-8 ">

      <div className="w-24 h-24 rounded-full overflow-hidden border">
        <img
          src={profile.avatar}
          alt="Profile avatar"
          className="block w-full h-full object-cover "
        />
      </div>

      <label className="cursor-pointer bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300">
        Upload new photo
        <input
          type="file"
          accept="image/png, image/jpeg, image/webp"
          className="hidden"
          onChange={handleImageChange}
        />
      </label>

    </div>
  );
}