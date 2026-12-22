 import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Box, Text } from "@chakra-ui/react";
import useTransactions from "../context/useTransactions";

const DetailedChart = () => {
  const { transactions } = useTransactions();

  // 1. Calculate total income and total expense directly
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  // 2. Create a simple array with just two items for the Bar Chart
  const data = [
    { name: "Income", amount: totalIncome },
    { name: "Expense", amount: totalExpense },
  ];

  return (
    <Box
      bg="white"
      p={6}
      borderRadius="xl"
      shadow="md"
      borderWidth="1px"
      borderColor="gray.100"
      mt={6}
    >
      <Text fontSize="lg" fontWeight="bold" color="gray.800" mb={4} textAlign="center">
        Income vs Expense
      </Text>

      {totalIncome === 0 && totalExpense === 0 ? (
        <Text fontSize="sm" color="gray.500" textAlign="center" py={10}>
          Add transactions to view the chart.
        </Text>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 14, fontWeight: "bold" }} 
              axisLine={false} 
              tickLine={false} 
            />
            <YAxis 
              tick={{ fontSize: 12 }} 
              axisLine={false} 
              tickLine={false} 
              tickFormatter={(value) => `₹${value}`}
            />
            <Tooltip
              cursor={{ fill: "transparent" }}
              formatter={(value) => `₹${Number(value).toFixed(2)}`}
            />
            <Bar 
              dataKey="amount" 
              radius={[6, 6, 0, 0]} 
              barSize={60}
            >
              {/* Dynamically color the bars: Income is Green, Expense is Red */}
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.name === "Income" ? "#38A169" : "#E53E3E"} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </Box>
  );
};

export default DetailedChart;