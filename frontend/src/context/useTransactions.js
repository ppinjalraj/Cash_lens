import { useContext } from "react";
import { TransactionContext } from "./TransactionContext";

const useTransactions = () => {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error(
      "useTransactions must be used within a TransactionProvider",
    );
  }

  // Return plain methods without toast logic
  return context;
};

export default useTransactions;
