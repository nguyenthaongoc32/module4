import { useState, useEffect } from "react";
import { Modal, InputNumber, Button } from "antd";
import axios from "axios";
import { backendUrl } from "../../App";

const EditCoinModal = ({ open, onClose, coinData, onSuccess }) => {
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [loading, setLoading] = useState(false);

  // Nếu coinData thay đổi → cập nhật form
  useEffect(() => {
    if (coinData) {
      setQuantity(coinData.quantity || 0);
      setPrice(coinData.price || coinData.buyPrice || 0); 
    }
  }, [coinData]);

  const handleUpdate = async () => {
    if (!coinData || !coinData.coin?._id) return;

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      await axios.put(
        `${backendUrl}/api/portfolio/${coinData.coin._id}`,
        { quantity, price },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      onSuccess(); // reload portfolio
      onClose();

    } catch (err) {
      console.error("Update coin failed:", err);
    } finally {
      setLoading(false);
    }
  };

  // KHÔNG render nếu chưa có coinData
  if (!coinData || !coinData.coin) return null;

  return (
    <Modal
      title={`Edit ${coinData.coin.name}`}
      open={open}
      onCancel={onClose}
      footer={null}
    >
      <div className="space-y-4">
        <div>
          <label>Quantity</label>
          <InputNumber
            min={0}
            className="w-full"
            value={quantity}
            onChange={setQuantity}
          />
        </div>

        <div>
          <label>Buy Price</label>
          <InputNumber
            min={0}
            className="w-full"
            value={price}
            onChange={setPrice}
          />
        </div>

        <Button
          type="primary"
          className="w-full"
          loading={loading}
          onClick={handleUpdate}
        >
          Update
        </Button>
      </div>
    </Modal>
  );
};

export default EditCoinModal;
