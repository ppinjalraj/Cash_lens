// //  import React, { useState } from "react";
// // import {
// //   Chart as ChartJS, ArcElement, CategoryScale, LinearScale,
// //   BarElement, Title, Tooltip, Legend
// // } from "chart.js";
// // import { Doughnut, Bar } from "react-chartjs-2";
// // import { Box, Heading, Text, Button, HStack, Grid, Divider, Collapse } from "@chakra-ui/react";
// // import useTransactions from "../context/useTransactions";

// // ChartJS.register(
// //   ArcElement, CategoryScale, LinearScale,
// //   BarElement, Title, Tooltip, Legend
// // );

// // const ExpenseChart = () => {
// //   const { transactions } = useTransactions();
  
// //   // Track active chart view: "doughnut", "bar", or null (hidden)
// //   const [activeChart, setActiveChart] = useState(null);

// //   const safeTransactions = Array.isArray(transactions) ? transactions : [];
  
// //   const expensesOnly = safeTransactions.filter((t) => t.type === "expense");
// //   const incomeOnly = safeTransactions.filter((t) => t.type === "income");

// //   const getCategoryTotals = (items) => {
// //     return items.reduce((acc, curr) => {
// //       const category = curr.category || "Other";
// //       acc[category] = (acc[category] || 0) + curr.amount;
// //       return acc;
// //     }, {});
// //   };

// //   const expenseTotals = getCategoryTotals(expensesOnly);
// //   const incomeTotals = getCategoryTotals(incomeOnly);

// //   const createChartData = (totals) => ({
// //     labels: Object.keys(totals),
// //     datasets: [
// //       {
// //         label: "Amount",
// //         data: Object.values(totals),
// //         backgroundColor: [
// //           "#3182CE", "#38A169", "#D69E2E", "#E53E3E",
// //           "#805AD5", "#DD6B20", "#00B5D8", "#319795"
// //         ],
// //         borderWidth: 1,
// //       },
// //     ],
// //   });

// //   const expenseChartData = createChartData(expenseTotals);
// //   const incomeChartData = createChartData(incomeTotals);

// //   const handleToggle = (type) => {
// //     // If clicking the already active chart, hide it. Otherwise, switch to it.
// //     setActiveChart(activeChart === type ? null : type);
// //   };

// //   return (
// //     <Box mt={6} p={5} borderWidth={1} borderRadius="xl" bg="white" shadow="md" w="full">
      
// //       {/* Top Toggle Controls */}
// //       <HStack justify="space-between" mb={2} wrap="wrap" spacing={3}>
// //         <Heading size="sm">Analytics & Visuals</Heading>
// //         <HStack spacing={2}>
// //           <Button
// //             size="sm"
// //             colorScheme={activeChart === "doughnut" ? "purple" : "gray"}
// //             variant={activeChart === "doughnut" ? "solid" : "outline"}
// //             onClick={() => handleToggle("doughnut")}
// //           >
// //             {activeChart === "doughnut" ? "Hide Pie Chart" : "🥧 Show Pie Chart"}
// //           </Button>
// //           <Button
// //             size="sm"
// //             colorScheme={activeChart === "bar" ? "purple" : "gray"}
// //             variant={activeChart === "bar" ? "solid" : "outline"}
// //             onClick={() => handleToggle("bar")}
// //           >
// //             {activeChart === "bar" ? "Hide Bar Chart" : "📊 Show Bar Chart"}
// //           </Button>
// //         </HStack>
// //       </HStack>

// //       {/* Expandable Container showing ONLY the selected chart layout */}
// //       <Collapse in={activeChart !== null} animateOpacity>
// //         {activeChart !== null && (
// //           <Box mt={4}>
// //             <Divider mb={4} />
// //             <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={6} alignItems="start">
              
// //               {/* Expenses Breakdown */}
// //               <Box p={3} borderWidth={1} borderRadius="md" bg="gray.50" textAlign="center">
// //                 <Heading size="xs" mb={3} color="red.500" textTransform="uppercase">Expenses Breakdown</Heading>
// //                 {expensesOnly.length === 0 ? (
// //                   <Text color="gray.500" fontSize="sm" py={8}>No expenses for this month.</Text>
// //                 ) : (
// //                   <Box maxW="220px" mx="auto">
// //                     {activeChart === "doughnut" ? (
// //                       <Doughnut data={expenseChartData} />
// //                     ) : (
// //                       <Bar data={expenseChartData} />
// //                     )}
// //                   </Box>
// //                 )}
// //               </Box>

// //               {/* Income Breakdown */}
// //               <Box p={3} borderWidth={1} borderRadius="md" bg="gray.50" textAlign="center">
// //                 <Heading size="xs" mb={3} color="green.500" textTransform="uppercase">Income Breakdown</Heading>
// //                 {incomeOnly.length === 0 ? (
// //                   <Text color="gray.500" fontSize="sm" py={8}>No income for this month.</Text>
// //                 ) : (
// //                   <Box maxW="220px" mx="auto">
// //                     {activeChart === "doughnut" ? (
// //                       <Doughnut data={incomeChartData} />
// //                     ) : (
// //                       <Bar data={incomeChartData} />
// //                     )}
// //                   </Box>
// //                 )}
// //               </Box>

// //             </Grid>
// //           </Box>
// //         )}
// //       </Collapse>
// //     </Box>
// //   );
// // };

// // export default ExpenseChart;

// import React, { useState } from "react";
// import {
//   Chart as ChartJS, ArcElement, CategoryScale, LinearScale,
//   BarElement, Title, Tooltip, Legend
// } from "chart.js";
// import { Doughnut, Bar } from "react-chartjs-2";
// import { Box, Heading, Text, Button, HStack, Grid, Divider } from "@chakra-ui/react";
// import useTransactions from "../context/useTransactions";

// ChartJS.register(
//   ArcElement, CategoryScale, LinearScale,
//   BarElement, Title, Tooltip, Legend
// );

// const ExpenseChart = () => {
//   const { transactions } = useTransactions();
  
//   // State to control active view: "overview", "pie", or "bar"
//   const [activeView, setActiveView] = useState("overview");

//   const safeTransactions = Array.isArray(transactions) ? transactions : [];
  
//   // Calculations for Expense Overview (Ratio)
//   const totalIncome = safeTransactions
//     .filter((t) => t.type === "income")
//     .reduce((acc, curr) => acc + curr.amount, 0);

//   const totalExpense = safeTransactions
//     .filter((t) => t.type === "expense")
//     .reduce((acc, curr) => acc + curr.amount, 0);

//   const expensePercentage = totalIncome > 0 ? Math.min(Math.round((totalExpense / totalIncome) * 100), 100) : (totalExpense > 0 ? 100 : 0);
//   const remainingPercentage = 100 - expensePercentage;

//   const overviewData = {
//     labels: ["Expense", "Remaining"],
//     datasets: [
//       {
//         data: [expensePercentage, remainingPercentage > 0 ? remainingPercentage : 0],
//         backgroundColor: ["#E53E3E", "#38A169"],
//         borderWidth: 1,
//       },
//     ],
//   };

//   // Calculations for Category Breakdowns
//   const expensesOnly = safeTransactions.filter((t) => t.type === "expense");
//   const incomeOnly = safeTransactions.filter((t) => t.type === "income");

//   const getCategoryTotals = (items) => {
//     return items.reduce((acc, curr) => {
//       const category = curr.category || "Other";
//       acc[category] = (acc[category] || 0) + curr.amount;
//       return acc;
//     }, {});
//   };

//   const expenseTotals = getCategoryTotals(expensesOnly);
//   const incomeTotals = getCategoryTotals(incomeOnly);

//   const createCategoryData = (totals) => ({
//     labels: Object.keys(totals),
//     datasets: [
//       {
//         label: "Amount",
//         data: Object.values(totals),
//         backgroundColor: [
//           "#3182CE", "#38A169", "#D69E2E", "#E53E3E",
//           "#805AD5", "#DD6B20", "#00B5D8", "#319795"
//         ],
//         borderWidth: 1,
//       },
//     ],
//   });

//   const expenseChartData = createCategoryData(expenseTotals);
//   const incomeChartData = createCategoryData(incomeTotals);

//   return (
//     <Box mt={6} p={5} borderWidth={1} borderRadius="xl" bg="white" shadow="md" w="full">
      
//       {/* Master Toggle Buttons to show only ONE chart view at a time */}
//       <HStack justify="space-between" mb={4} wrap="wrap" spacing={2}>
//         <Heading size="sm">Financial Visuals</Heading>
//         <HStack spacing={2}>
//           <Button
//             size="sm"
//             colorScheme={activeView === "overview" ? "purple" : "gray"}
//             variant={activeView === "overview" ? "solid" : "outline"}
//             onClick={() => setActiveView("overview")}
//           >
//             Overview
//           </Button>
//           <Button
//             size="sm"
//             colorScheme={activeView === "pie" ? "purple" : "gray"}
//             variant={activeView === "pie" ? "solid" : "outline"}
//             onClick={() => setActiveView("pie")}
//           >
//             Pie Breakdown
//           </Button>
//           <Button
//             size="sm"
//             colorScheme={activeView === "bar" ? "purple" : "gray"}
//             variant={activeView === "bar" ? "solid" : "outline"}
//             onClick={() => setActiveView("bar")}
//           >
//             Bar Breakdown
//           </Button>
//         </HStack>
//       </HStack>

//       <Divider mb={4} />

//       {/* View 1: Expense Overview Ratio Chart */}
//       {activeView === "overview" && (
//         <Box textAlign="center" py={2}>
//           <Heading size="xs" mb={3} color="gray.600" textTransform="uppercase">Expense Overview Ratio</Heading>
//           <Text fontSize="sm" color="gray.500" mb={2}>
//             Expense: {expensePercentage}% | Remaining: {remainingPercentage}%
//           </Text>
//           <Box maxW="220px" mx="auto">
//             <Doughnut data={overviewData} />
//           </Box>
//         </Box>
//       )}

//       {/* View 2 & 3: Side-by-Side Category Breakdowns (Pie or Bar) */}
//       {(activeView === "pie" || activeView === "bar") && (
//         <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={6} alignItems="start">
          
//           {/* Expenses Breakdown */}
//           <Box p={3} borderWidth={1} borderRadius="md" bg="gray.50" textAlign="center">
//             <Heading size="xs" mb={3} color="red.500" textTransform="uppercase">Expenses Breakdown</Heading>
//             {expensesOnly.length === 0 ? (
//               <Text color="gray.500" fontSize="sm" py={8}>No expenses for this month.</Text>
//             ) : (
//               <Box maxW="220px" mx="auto">
//                 {activeView === "pie" ? (
//                   <Doughnut data={expenseChartData} />
//                 ) : (
//                   <Bar data={expenseChartData} />
//                 )}
//               </Box>
//             )}
//           </Box>

//           {/* Income Breakdown */}
//           <Box p={3} borderWidth={1} borderRadius="md" bg="gray.50" textAlign="center">
//             <Heading size="xs" mb={3} color="green.500" textTransform="uppercase">Income Breakdown</Heading>
//             {incomeOnly.length === 0 ? (
//               <Text color="gray.500" fontSize="sm" py={8}>No income for this month.</Text>
//             ) : (
//               <Box maxW="220px" mx="auto">
//                 {activeView === "pie" ? (
//                   <Doughnut data={incomeChartData} />
//                 ) : (
//                   <Bar data={incomeChartData} />
//                 )}
//               </Box>
//             )}
//           </Box>

//         </Grid>
//       )}
//     </Box>
//   );
// };

// export default ExpenseChart;

import React, { useState } from "react";
import { 
  Chart as ChartJS, ArcElement, CategoryScale, LinearScale, 
  BarElement, Title, Tooltip, Legend 
} from "chart.js";
import { Doughnut, Bar } from "react-chartjs-2";
import { Box, Heading, Text, Button, HStack, Grid, Divider } from "@chakra-ui/react";
import useTransactions from "../context/useTransactions";

ChartJS.register(
  ArcElement, CategoryScale, LinearScale, 
  BarElement, Title, Tooltip, Legend
);

const ExpenseChart = () => {
  const { transactions } = useTransactions();
  
  // State to control active view: "overview", "pie", or "bar"
  const [activeView, setActiveView] = useState("overview");

  const safeTransactions = Array.isArray(transactions) ? transactions : [];
  
  // Calculations for Expense Overview (Ratio)
  const totalIncome = safeTransactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = safeTransactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expensePercentage = totalIncome > 0 ? Math.min(Math.round((totalExpense / totalIncome) * 100), 100) : (totalExpense > 0 ? 100 : 0);
  const remainingPercentage = 100 - expensePercentage;

  const overviewData = {
    labels: ["Expense", "Remaining"],
    datasets: [
      {
        data: [expensePercentage, remainingPercentage > 0 ? remainingPercentage : 0],
        backgroundColor: ["#E53E3E", "#38A169"],
        borderWidth: 1,
      },
    ],
  };

  // Calculations for Category Breakdowns
  const expensesOnly = safeTransactions.filter((t) => t.type === "expense");
  const incomeOnly = safeTransactions.filter((t) => t.type === "income");

  const getCategoryTotals = (items) => {
    return items.reduce((acc, curr) => {
      const category = curr.category || "Other";
      acc[category] = (acc[category] || 0) + curr.amount;
      return acc;
    }, {});
  };

  const expenseTotals = getCategoryTotals(expensesOnly);
  const incomeTotals = getCategoryTotals(incomeOnly);

  const createCategoryData = (totals) => ({
    labels: Object.keys(totals),
    datasets: [
      {
        label: "Amount",
        data: Object.values(totals),
        backgroundColor: [
          "#3182CE", "#38A169", "#D69E2E", "#E53E3E", 
          "#805AD5", "#DD6B20", "#00B5D8", "#319795"
        ],
        borderWidth: 1,
      },
    ],
  });

  const expenseChartData = createCategoryData(expenseTotals);
  const incomeChartData = createCategoryData(incomeTotals);

  return (
    <Box mt={6} p={5} borderWidth={1} borderRadius="xl" bg="white" shadow="md" w="full">
      
      {/* Master Toggle Buttons to show only ONE chart view at a time */}
      <HStack justify="space-between" mb={4} wrap="wrap" spacing={2}>
        <Heading size="sm">Financial Visuals</Heading>
        <HStack spacing={2}>
          <Button 
            size="sm" 
            colorScheme={activeView === "overview" ? "purple" : "gray"} 
            variant={activeView === "overview" ? "solid" : "outline"}
            onClick={() => setActiveView("overview")}
          >
            Overview
          </Button>
          <Button 
            size="sm" 
            colorScheme={activeView === "pie" ? "purple" : "gray"} 
            variant={activeView === "pie" ? "solid" : "outline"}
            onClick={() => setActiveView("pie")}
          >
            Pie Breakdown
          </Button>
          <Button 
            size="sm" 
            colorScheme={activeView === "bar" ? "purple" : "gray"} 
            variant={activeView === "bar" ? "solid" : "outline"}
            onClick={() => setActiveView("bar")}
          >
            Bar Breakdown
          </Button>
        </HStack>
      </HStack>

      <Divider mb={4} />

      {/* View 1: Expense Overview Ratio Chart (Larger Size) */}
      {activeView === "overview" && (
        <Box textAlign="center" py={2}>
          <Heading size="xs" mb={3} color="gray.600" textTransform="uppercase">Expense Overview Ratio</Heading>
          <Text fontSize="sm" color="gray.500" mb={2}>
            Expense: {expensePercentage}% | Remaining: {remainingPercentage}%
          </Text>
          <Box maxW="320px" mx="auto">
            <Doughnut data={overviewData} />
          </Box>
        </Box>
      )}

      {/* View 2 & 3: Side-by-Side Category Breakdowns (Larger Size) */}
      {(activeView === "pie" || activeView === "bar") && (
        <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={6} alignItems="start">
          
          {/* Expenses Breakdown */}
          <Box p={3} borderWidth={1} borderRadius="md" bg="gray.50" textAlign="center">
            <Heading size="xs" mb={3} color="red.500" textTransform="uppercase">Expenses Breakdown</Heading>
            {expensesOnly.length === 0 ? (
              <Text color="gray.500" fontSize="sm" py={8}>No expenses for this month.</Text>
            ) : (
              <Box maxW="300px" mx="auto">
                {activeView === "pie" ? (
                  <Doughnut data={expenseChartData} />
                ) : (
                  <Bar data={expenseChartData} />
                )}
              </Box>
            )}
          </Box>

          {/* Income Breakdown */}
          <Box p={3} borderWidth={1} borderRadius="md" bg="gray.50" textAlign="center">
            <Heading size="xs" mb={3} color="green.500" textTransform="uppercase">Income Breakdown</Heading>
            {incomeOnly.length === 0 ? (
              <Text color="gray.500" fontSize="sm" py={8}>No income for this month.</Text>
            ) : (
              <Box maxW="300px" mx="auto">
                {activeView === "pie" ? (
                  <Doughnut data={incomeChartData} />
                ) : (
                  <Bar data={incomeChartData} />
                )}
              </Box>
            )}
          </Box>

        </Grid>
      )}
    </Box>
  );
};

export default ExpenseChart;