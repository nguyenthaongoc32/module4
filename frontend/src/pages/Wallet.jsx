import { useEffect, useState } from "react";
import { Button, Spin } from "antd";
import axios from "axios";
import { backendUrl } from "../App";
import DepositModal from "../component/wallet/DepositModal";
import WithdrawModal from "../component/wallet/WithdrawModal";
import { toast } from "react-toastify"
const Wallet = () => {
    const [wallet, setWallet] = useState({ balance: 0, transactions: [] });
    const [hideBalance, setHideBalance] = useState(false);
    const [loading, setLoading] = useState(true);

    const [openDeposit, setOpenDeposit] = useState(false);
    const [openWithdraw, setOpenWithdraw] = useState(false);

    const fetchWallet = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");

            const res = await axios.get(`${backendUrl}/api/wallet`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setWallet(res.data);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load wallet");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWallet();
    }, []);

    const formatMoney = (num) =>
        num?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

    if (loading) return <Spin size="large" className="mt-10" />;

    return (
        <div className="p-6 max-w-4xl mx-auto bg-white shadow-md rounded-lg ">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Wallet</h1>

                <Button onClick={() => setHideBalance(!hideBalance)}>
                    {hideBalance ? "Show Balance" : "Hide Balance"}
                </Button>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg mt-4">
                <h3 className="text-lg font-semibold">Available Balance</h3>
                <p className="text-3xl font-bold mt-1">
                    {hideBalance ? "****" : `$${formatMoney(wallet.balance)}`}
                </p>
            </div>

            <div className="flex gap-4 mt-4">
                <Button type="primary" onClick={() => setOpenDeposit(true)}>
                    Deposit
                </Button>

                <Button danger onClick={() => setOpenWithdraw(true)}>
                    Withdraw
                </Button>
            </div>


            <div className="mt-6">
                <h2 className="text-xl font-bold">Transaction History</h2>
                <div className="border rounded mt-2 max-h-72 overflow-auto">
                    {(!wallet.transactions || wallet.transactions.length === 0) ? (
                        <p className="p-3 text-gray-500">No transactions</p>
                    ) : (
                        wallet.transactions.map((t, index) => (
                            <div key={index} className="flex justify-between p-3 border-b text-sm">
                                <span className={t.action === "Deposited" ? "text-green-600" : "text-red-600"}>
                                    {t.action}
                                </span>
                                <span>${formatMoney(t.amount)}</span>
                                <span>{new Date(t.date).toLocaleString()}</span>
                            </div>
                        ))
                    )}
                </div>

            </div>


            <DepositModal open={openDeposit} onClose={() => setOpenDeposit(false)} refresh={fetchWallet} />
            <WithdrawModal open={openWithdraw} onClose={() => setOpenWithdraw(false)} refresh={fetchWallet} />
        </div>
    );
};

export default Wallet;
