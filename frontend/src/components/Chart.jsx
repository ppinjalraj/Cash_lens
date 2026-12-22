 import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Box, Text } from "@chakra-ui/react";
import useTransactions from "../context/useTransactions";

const Chart = () => {
  const { transactions } = useTransactions();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const remaining = income - expense;

  const data = [
    { name: "Expense", value: expense },
    { name: "Remaining", value: remaining > 0 ? remaining : 0 },
  ];

  const COLORS = ["#E53E3E", "#38A169"];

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
        Expense Overview
      </Text>

      {income === 0 ? (
        <Text fontSize="sm" color="gray.500" textAlign="center" py={10}>
          Add income to view chart.
        </Text>
      ) : (
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60} // This makes it a Donut Chart
              outerRadius={80}
              labelLine={false}
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
              }
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) => `₹${Number(value).toFixed(2)}`}
            />

            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Box>
  );
};

export default Chart;