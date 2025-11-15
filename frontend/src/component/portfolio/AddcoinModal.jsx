import { useEffect, useState } from "react";
import { Modal, Select, InputNumber, Button, message } from "antd";
import axios from "axios";
import { backendUrl } from "../../App";

const AddCoinModal = ({ open, onClose, onSuccess }) => {
  const [coins, setCoins] = useState([]);
  const [coinId, setCoinId] = useState(null);
  const [quantity, setQuantity] = useState(0);
  const [buyPrice, setBuyPrice] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchCoins = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(`${backendUrl}/api/coins`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCoins(res.data);
    } catch (err) {
      console.error("Load coins failed:", err);
      message.error("Failed to load coins list");
    }
  };

  const handleSubmit = async () => {
    if (!coinId) return message.error("Please select coin");
    if (quantity <= 0) return message.error("Invalid quantity");
  
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
  
      await axios.post(
        `${backendUrl}/api/portfolio/add`,
        { coinId, quantity, price: buyPrice },
        { headers: { Authorization: `Bearer ${token}` } }
      );
  
      message.success("Coin added successfully!");
      setCoinId(null);
      setQuantity(0);
      setBuyPrice(0);
      onSuccess();  
      onClose();
  
    } catch (err) {
      console.error("Add coin failed:", err);
      message.error("Add coin failed.");
    } finally {
      setLoading(false);
    }
  };
  

  useEffect(() => {
    if (open) fetchCoins();
  }, [open]);

  return (
    <Modal
      title="Add Coin"
      open={open}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>Cancel</Button>,
        <Button key="ok" type="primary" loading={loading} onClick={handleSubmit}>
          Add
        </Button>,
      ]}
    >
      <div className="space-y-4">

        <Select
          showSearch
          placeholder="Select coin"
          style={{ width: "100%" }}
          value={coinId}
          onChange={(v) => setCoinId(v)}
          options={coins.map((c) => ({
            label: `${c.name} (${c.symbol})`,
            value: c._id,
          }))}
        />

        <InputNumber
          min={0}
          value={quantity}
          onChange={(v) => setQuantity(v)}
          placeholder="Quantity"
          style={{ width: "100%" }}
        />

        <InputNumber
          min={0}
          value={buyPrice}
          onChange={(v) => setBuyPrice(v)}
          placeholder="Buy Price"
          style={{ width: "100%" }}
        />

      </div>
    </Modal>
  );
};

export default AddCoinModal;
