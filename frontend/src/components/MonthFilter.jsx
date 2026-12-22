import { Box, Select, Flex } from "@chakra-ui/react";
import useTransactions from "../context/useTransactions";

const MonthFilter = () => {
  const { selectedMonth, setSelectedMonth, allTransactions } = useTransactions();

  // Find all unique months that have transactions so we can populate the dropdown
  const uniqueMonths = [...new Set(allTransactions.map(t => {
    if (!t.date) return "";
    return new Date(t.date).toISOString().slice(0, 7);
  }))].filter(Boolean).sort().reverse();

  return (
    <Flex justify="flex-end" mb={4}>
      <Box w="200px">
        <Select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          bg="white"
          shadow="sm"
          fontWeight="bold"
        >
          {uniqueMonths.length === 0 && (
            <option value={selectedMonth}>Current Month</option>
          )}
          {uniqueMonths.map(month => {
            // Format "2026-08" into "August 2026"
            const dateObj = new Date(month + "-01");
            const monthName = dateObj.toLocaleDateString('default', { month: 'long', year: 'numeric' });
            return (
              <option key={month} value={month}>
                {monthName}
              </option>
            );
          })}
        </Select>
      </Box>
    </Flex>
  );
};

export default MonthFilter;