 import { Box, Text, Heading, Flex, Divider, VStack } from "@chakra-ui/react";
import useTransactions from "../context/useTransactions";

const Balance = () => {
  const { transactions } = useTransactions();

  // 1. Calculate total income
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, current) => acc + current.amount, 0);

  // 2. Calculate total expenses
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, current) => acc + current.amount, 0);

  // 3. Calculate grand total
  const totalBalance = income - expense;

  return (
    <Box 
      bg="white" 
      p={6} 
      borderRadius="xl" 
      shadow="md" 
      mb={6} 
      borderWidth="1px" 
      borderColor="gray.100"
    >
      <VStack spacing={1}>
        <Text fontSize="lg" fontWeight="bold" color="gray.800">
          Your Balance
        </Text>
        {/* Color changes to red if balance goes negative */}
        <Heading size="lg" color={totalBalance >= 0 ? "green.500" : "red.500"}>
          ₹ {totalBalance.toFixed(2)}
        </Heading>
      </VStack>

      <Divider my={5} borderColor="gray.200" />

      <Flex justify="space-between" textAlign="center">
        <Box flex="1">
          <Text color="gray.500" fontSize="md">
            Income
          </Text>
          <Text color="green.500" fontSize="lg" fontWeight="semibold">
            +₹ {income.toFixed(2)}
          </Text>
        </Box>
        
        <Box flex="1">
          <Text color="gray.500" fontSize="md">
            Expense
          </Text>
          <Text color="red.400" fontSize="lg" fontWeight="semibold">
            -₹ {expense.toFixed(2)}
          </Text>
        </Box>
      </Flex>
    </Box>
  );
};

export default Balance;