import { Modal, InputNumber} from "antd";
import axios from "axios";
import { backendUrl } from "../../App";
import { useState } from "react";
import {toast} from "react-toastify"
 const DepositModal = ({ open, onClose, refresh }) => {
  const [amount, setAmount] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleDeposit = async () => {
    if (amount <= 0) return message.error("Amount must be greater than 0");

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${backendUrl}/api/wallet/deposit`,
        { amount },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Deposit successful");
      refresh(); 
      onClose();
      setAmount(0);
    } catch (err) {
        toast.error(err.response?.data?.message || "Deposit failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title="Deposit Money"
      open={open}
      onOk={handleDeposit}
      okText="Deposit"
      confirmLoading={loading}
      onCancel={onClose}
    >
      <p className="mb-2 font-semibold">Enter deposit amount:</p>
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

export default DepositModal;
