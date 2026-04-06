import { useContext } from "react";
import { ProfileContext } from "../../context/ProfileContext";

export default function InitialsAvatar({ size = 40 }) {
  const { profile } = useContext(ProfileContext);

  const initials = profile.username
    ? profile.username.slice(0, 2).toUpperCase()
    : "U";

  return (
    <div
      style={{ width: size, height: size }}
      className="flex items-center justify-center rounded-full bg-blue-600 text-white font-semibold cursor-pointer"
    >
      {initials}
    </div>
  );
}