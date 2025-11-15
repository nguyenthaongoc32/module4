import { Modal, InputNumber } from "antd";
import axios from "axios";
import { backendUrl } from "../../App";
import { useState } from "react";
import {toast } from "react-toastify"
const WithdrawModal = ({ open, onClose, refresh }) => {
  const [amount, setAmount] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleWithdraw = async () => {
    if (amount <= 0) return message.error("Amount must be greater than 0");

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${backendUrl}/api/wallet/withdraw`,
        { amount },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Withdraw successful");
      refresh();
      onClose();
      setAmount(0);
    } catch (err) {
        toast.error(err.response?.data?.message || "Withdraw failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Withdraw Money"
      open={open}
      onOk={handleWithdraw}
      okText="Withdraw"
      confirmLoading={loading}
      onCancel={onClose}
    >
      <p className="mb-2 font-semibold">Enter withdrawal amount:</p>
      <InputNumber
        min={1}
        className="w-full"
        value={amount}
        onChange={setAmount}
        placeholder="Amount in USD"
      />
    </Modal>
  );
};

export default WithdrawModal;
