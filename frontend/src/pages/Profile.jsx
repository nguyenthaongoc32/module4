import { useEffect, useState } from "react";
import { Button, message } from "antd";
import axios from "axios";
import { backendUrl } from "../App";

import Sidebar from "../component/profile/Sidebar";
import ProfileInfo from "../component/profile/ProfileInfo";

const Profile = () => {
  const [editMode, setEditMode] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    avatar: "",
  });

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(`${backendUrl}/api/user/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const u = res.data;

      setForm({
        fullName: u.fullName,
        email: u.email,
        password: "",
        avatar: u.avatar || "",
      });
    } catch (err) {
      message.error("Cannot load profile");
    }
  };

  const updateProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        `${backendUrl}/api/user/profile`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      message.success("Profile updated successfully");
      setEditMode(false);

      fetchProfile();
    } catch {
      message.error("Update failed");
    }
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setForm({ ...form, avatar: reader.result });
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen flex">

      <Sidebar
        form={form}
        editMode={editMode}
        onAvatarChange={handleAvatarUpload}
      />

      <main className="flex-1 p-10">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">My Profile</h1>

          <Button
            type="primary"
            onClick={() => setEditMode(!editMode)}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {editMode ? "Cancel" : "Edit"}
          </Button>
        </div>

        <ProfileInfo form={form} editMode={editMode} setForm={setForm} />

        {editMode && (
          <div className="flex justify-end mt-6 space-x-4">
            <Button
              onClick={() => setEditMode(false)}
              className="bg-gray-700 text-white"
            >
              Cancel
            </Button>

            <Button
              type="primary"
              className="bg-blue-600 px-6"
              onClick={updateProfile}
            >
              Save Change
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Profile;
