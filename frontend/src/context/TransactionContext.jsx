import { createContext, useReducer, useEffect, useState } from "react";

const TransactionContext = createContext();
export { TransactionContext };

const initialState = { transactions: [] };

const transactionReducer = (state, action) => {
  switch (action.type) {
    case "SET_TRANSACTIONS":
      return { ...state, transactions: action.payload };
    case "ADD_TRANSACTION":
      return { 
        ...state, 
        transactions: [action.payload, ...(Array.isArray(state.transactions) ? state.transactions : [])] 
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: Array.isArray(state.transactions) ? state.transactions.filter((t) => t._id !== action.payload) : [],
      };
    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: Array.isArray(state.transactions) ? state.transactions.map((t) =>
          t._id === action.payload._id ? action.payload : t
        ) : [],
      };
    default:
      return state;
  }
};

export const TransactionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(transactionReducer, initialState);
  const currentMonthString = new Date().toISOString().slice(0, 7);
  const [selectedMonth, setSelectedMonth] = useState(currentMonthString);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/expenses");
        const data = await response.json();
        
        if (Array.isArray(data)) {
          dispatch({ type: "SET_TRANSACTIONS", payload: data });
        } else {
          dispatch({ type: "SET_TRANSACTIONS", payload: [] }); 
        }
      } catch (error) {
        console.error("Failed to fetch:", error);
        dispatch({ type: "SET_TRANSACTIONS", payload: [] });
      }
    };
    fetchTransactions();
  }, []);

  // UPDATED ADD TRANSACTION WITH ERROR LOGGING
  const addTransaction = async (transaction) => {
    try {
      const response = await fetch("http://localhost:5000/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(transaction),
      });
      const data = await response.json();
      
      if (!response.ok) {
        console.error("Server rejected add:", data);
        return;
      }
      
      dispatch({ type: "ADD_TRANSACTION", payload: data });
    } catch (error) {
      console.error("Failed to add network error:", error);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/expenses/${id}`, { method: "DELETE" });
      dispatch({ type: "DELETE_TRANSACTION", payload: id });
    } catch (error) {
      console.error("Failed to delete:", error);
    }
  };

  const updateTransaction = async (id, updatedData) => {
    try {
      const response = await fetch(`http://localhost:5000/api/expenses/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      const data = await response.json();
      
      if (!response.ok) {
        console.error("Server rejected update:", data);
        return;
      }
      
      dispatch({ type: "UPDATE_TRANSACTION", payload: data });
    } catch (error) {
      console.error("Failed to update:", error);
    }
  };

  const safeTransactions = Array.isArray(state.transactions) ? state.transactions : [];
  const filteredTransactions = safeTransactions.filter((transaction) => {
    if (!transaction.date) return false;
    const transactionMonth = new Date(transaction.date).toISOString().slice(0, 7);
    return transactionMonth === selectedMonth;
  });

  return (
    <TransactionContext.Provider
      value={{
        transactions: filteredTransactions,
        allTransactions: safeTransactions,
        selectedMonth,
        setSelectedMonth,
        addTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};