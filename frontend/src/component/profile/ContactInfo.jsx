import { Input, Select } from "antd";
import { MailOutlined, PhoneOutlined } from "@ant-design/icons";

const ContactInfo = ({ form, editMode, setForm }) => {
  return (
    <section className="mt-8 bg-[#121316] p-6 rounded-xl border border-gray-800">
      <h2 className="text-lg font-semibold mb-4">Contact Information</h2>

      <div className="grid grid-cols-2 gap-5">
        <div>
          <label className="block text-gray-400 mb-1 text-sm">Email</label>
          <Input
            disabled={!editMode}
            prefix={<MailOutlined />}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="bg-black border-gray-700 text-white"
          />
        </div>

        <div>
          <label className="block text-gray-400 mb-1 text-sm">Phone</label>
          <Input
            disabled={!editMode}
            prefix={<PhoneOutlined />}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="bg-black border-gray-700 text-white"
          />
        </div>

        <div>
          <label className="block text-gray-400 mb-1 text-sm">Location</label>
          <Select
            disabled={!editMode}
            value={form.location}
            onChange={(v) => setForm({ ...form, location: v })}
            className="w-full text-white"
            options={[
              { label: "United States", value: "United States" },
              { label: "Vietnam", value: "Vietnam" },
              { label: "Singapore", value: "Singapore" },
            ]}
          />
        </div>

        <div>
          <label className="block text-gray-400 mb-1 text-sm">Currency</label>
          <Select
            disabled={!editMode}
            value={form.currency}
            onChange={(v) => setForm({ ...form, currency: v })}
            className="w-full text-white"
            options={[
              { label: "US Dollar ($)", value: "USD" },
              { label: "Vietnam Dong (₫)", value: "VND" },
              { label: "Euro (€)", value: "EUR" },
            ]}
          />
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
