 import { useState } from "react";
import {
  Box,
  Input,
  Button,
  FormControl,
  FormLabel,
  Select,
  Textarea,
  useToast,
} from "@chakra-ui/react";
import useTransactions from "../context/useTransactions";

const TransactionForm = () => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Other");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("expense"); 

  // 1. ADDED: Set today's date as the default value (Format: YYYY-MM-DD)
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);

  const toast = useToast();
  const { addTransaction } = useTransactions();

  const handleSubmit = (e) => {
    e.preventDefault();

    const numericAmount = parseFloat(amount);

    if (!title || isNaN(numericAmount) || numericAmount <= 0 || !date) {
      toast({
        title: "Invalid input",
        description: "Please provide valid details including a date.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // 2. ADDED: Include the selected date in the transaction data
    const newTransaction = {
      title,
      amount: numericAmount,
      category,
      description,
      type,
      date, 
    };

    addTransaction(newTransaction);

    toast({
      title: "Transaction Added",
      description: `"${title}" added on ${date}.`,
      status: "success",
      duration: 3000,
      isClosable: true,
      position: "top",
    });

    // 3. Reset form fields (and reset date back to today)
    setTitle("");
    setAmount("");
    setCategory("Other");
    setDescription("");
    setType("expense");
    setDate(today); 
  };

  return (
    <Box as="form" onSubmit={handleSubmit} mb={6}>
      <FormControl mb={3} isRequired>
        <FormLabel>Transaction Type</FormLabel>
        <Select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </Select>
      </FormControl>

      {/* ADDED: A date picker input */}
      <FormControl mb={3} isRequired>
        <FormLabel>Date</FormLabel>
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </FormControl>

      <FormControl mb={3} isRequired>
        <FormLabel>Title</FormLabel>
        <Input
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </FormControl>

      <FormControl mb={3} isRequired>
        <FormLabel>Amount</FormLabel>
        <Input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </FormControl>

      <FormControl mb={3} isRequired>
        <FormLabel>Category</FormLabel>
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Education">Education</option>
          <option value="Salary">Salary</option>
          <option value="Other">Other</option>
        </Select>
      </FormControl>

      <FormControl mb={4}>
        <FormLabel>Description</FormLabel>
        <Textarea
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </FormControl>

      <Button type="submit" colorScheme="teal" width="full">
        Add Transaction
      </Button>
    </Box>
  );
};

export default TransactionForm;