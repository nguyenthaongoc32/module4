import { Avatar } from "antd";

const Sidebar = ({ form, editMode, onAvatarChange }) => {
  return (
    <aside className="w-72  border-r border-gray-800 p-6 flex flex-col items-center">
      <div className="relative">
        <Avatar size={110} src={form.avatar} className="shadow-lg" />

        {editMode && (
          <input
            type="file"
            className="absolute inset-0 opacity-0 cursor-pointer"
            onChange={onAvatarChange}
          />
        )}
      </div>

      <h2 className="mt-4 text-lg font-semibold">{form.fullName}</h2>
      <p className="text-gray-400 text-sm">{form.email}</p>

      <nav className="w-full mt-8 space-y-3">
        <div className="px-4 py-2 bg-[#1b1c1f] rounded-lg text-blue-400 cursor-pointer">
          My Profile
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
