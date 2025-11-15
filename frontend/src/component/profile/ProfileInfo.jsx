import { Input } from "antd";

const ProfileInfo = ({ form, editMode, setForm }) => {
  return (
    <section className="mt-8  p-6 rounded-xl border border-gray-800">
      <h2 className="text-lg font-semibold mb-4">Profile Information</h2>

      <div className="grid grid-cols-1 gap-5">
        {/* Fullname */}
        <div>
          <label className="block text-gray-400 mb-1 text-sm">Full Name</label>
          <Input
            disabled={!editMode}
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="bg-black border-gray-700 text-white"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-400 mb-1 text-sm">Email</label>
          <Input
            disabled={!editMode}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="bg-black border-gray-700 text-white"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-gray-400 mb-1 text-sm">New Password</label>
          <Input.Password
            disabled={!editMode}
            placeholder="Enter new password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="bg-black border-gray-700 text-white"
          />
        </div>
      </div>
    </section>
  );
};

export default ProfileInfo;
