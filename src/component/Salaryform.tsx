"use client";
import { useEffect, useMemo, useState } from "react";
import { InputForm } from "./ui/Inputfield";
import { chainsToTSender, tsenderAbi, erc20Abi } from "@/constant";
import {
  useChainId,
  useReadContract,
  useConfig,
  useAccount,
  useWriteContract,
} from "wagmi";
import { readContract, waitForTransactionReceipt } from "@wagmi/core";
import { calculateTotal } from "@/utils/calculateTotal/calculateTotal";

const Salarypage = () => {
  const [tokenadd, setTokenAdd] = useState("");
  const [recipients, setRecipients] = useState("");
  const [amounts, setAmounts] = useState("");
  const chainId = useChainId();
  const config = useConfig();
  const account = useAccount();
  const total: number = useMemo(() => calculateTotal(amounts), [amounts]);
  const { data: hash, isPending, writeContractAsync } = useWriteContract();
const allAmount = amounts
  .split(/[,\n]+/)
  .map((amt) => Number(amt.trim()))
  .filter((amt) => !isNaN(amt))
  .reduce((sum, amt) => sum + amt, 0);

  async function getApprovedAmount(
    tSenderAddress: string | null,
  ): Promise<number> {
    if (!tSenderAddress) {
      return 0;
    }

    const response = await readContract(config, {
      abi: erc20Abi,
      address: tokenadd as `0x${string}`,
      functionName: "allowance",
      args: [account.address, tSenderAddress as `0x${string}`],
    });

    return response as number;
  }

  async function Sendtransact() {
    console.log("submitted");
    const tSenderAddress = chainsToTSender[chainId]["tsender"];
    const ApprovedAmount = await getApprovedAmount(tSenderAddress);
    if (ApprovedAmount < total) {
      const approvalHash = await writeContractAsync({
        abi: erc20Abi,
        address: tokenadd as `0x${string}`,
        functionName: "approve",
        args: [tSenderAddress as `0x${string}`, BigInt(total)],
      });
      const approvalReceipt = await waitForTransactionReceipt(config, {
        hash: approvalHash,
      });
      console.log(approvalReceipt);
    } else {
      await writeContractAsync({
        abi: tsenderAbi,
        address: tokenadd as `0x${string}`,
        functionName: "airdropErc20",
        args: [
          tokenadd,
          recipients
            .split(/[,\n]+/)
            .map((addr) => addr.trim())
            .filter((addr) => addr !== ""),
          amounts
            .split(/[,\n]+/)
            .map((amt) => amt.trim())
            .filter((amt) => amt !== ""),
          BigInt(total),
        ],
      });
    }
    console.log(ApprovedAmount);
  }

//   useEffect(() => {
//   const savedToken = localStorage.getItem("tokenadd");
//   const savedRecipients = localStorage.getItem("recipients");
//   const savedAmounts = localStorage.getItem("amounts");

//   if (savedToken) setTokenAdd(savedToken);
//   if (savedRecipients) setRecipients(savedRecipients);
//   if (savedAmounts) setAmounts(savedAmounts);
// }, []);
  return (
    <section className="flex items-center justify-center mt-[3%]">
      <main className="w-full md:max-w-[700px] space-y-5 border-[#FFFFFF1A] border-2 rounded-2xl p-5">
        <h1 className="text-center font-bold w-full text-3xl"> Comfypay</h1>
        <InputForm
          label="Token Address"
          placeholder="0x"
          value={tokenadd}
          onChange={(e) => setTokenAdd(e.target.value)}
        />

        <InputForm
          label="Employees Address"
          placeholder="0x123..., 0x456..."
          value={recipients}
          onChange={(e) => setRecipients(e.target.value)}
          large={true}
        />
        <InputForm
          label="Amounts "
          placeholder="100, 200, 300..."
          value={amounts}
          onChange={(e) => setAmounts(e.target.value)}
          large={true}
        />
        <div className="border-[#FFFFFF1A] border-2 rounded-2xl p-5">
          <h1 className="text-lg font-bold mb-5">
            Transaction Details
          </h1>
          <div className="flex items-center justify-between">
            <span>Amounts:</span>
            <span>{allAmount}</span>
          </div>
        </div>
        {/* <span>
          {allAmount}
        </span> */}
        <button
          onClick={Sendtransact}
          className="bg-[#0D7534] p-3 rounded-2xl hover:bg-[#17D45C] hover:text-white w-full text-center font-medium cursor-pointer text-xl"
        >
         {isPending ? "confirming token" : "send token"}
        </button>
      </main>
    </section>
  );
};

export default Salarypage;

// cerc20 contract address : 0x3B9cABcf20eDa599c5DF823F46EB2eABe99BDa40
