// import { Box, Heading, Grid } from "@chakra-ui/react";
// import { TransactionProvider } from "./context/TransactionContext";
// import MonthFilter from "./components/MonthFilter";
// import Balance from "./components/Balance";
// import TransactionForm from "./components/TransactionForm";
// import TransactionList from "./components/TransactionList";
// import ExpenseChart from "./components/ExpenseChart";

// function App() {
//   return (
//     <TransactionProvider>
//       <Box bg="gray.50" minH="100vh" py={10} px={4}>
//         <Box maxW="1200px" mx="auto">
//           <Heading textAlign="center" mb={6}>
//             Expense Tracker 💰
//           </Heading>

//           {/* Month Filter */}
//           <MonthFilter />

//           <Grid
//             templateColumns={{ base: "1fr", lg: "5fr 4fr" }} // Left side is wider for charts, right side (TransactionList) is slightly narrower and compact
//             gap={6}
//             alignItems="start"
//           >
//             {/* Left Column: Balance, Form, and Chart */}
//             <Box bg="white" p={6} borderRadius="xl" shadow="md">
//               <Balance />
//               <TransactionForm />
//               <ExpenseChart />
//             </Box>

//             {/* Right Column: Transaction List & Search (Slightly narrower) */}
//             <Box bg="white" p={6} borderRadius="xl" shadow="md">
//               <TransactionList />
//             </Box>
//           </Grid>
//         </Box>
//       </Box>
//     </TransactionProvider>
//   );
// }

// export default App;

import { Box, Heading, Grid } from "@chakra-ui/react";
import { TransactionProvider } from "./context/TransactionContext";
import MonthFilter from "./components/MonthFilter";
import Balance from "./components/Balance";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import ExpenseChart from "./components/ExpenseChart";
import AiChat from './components/AiChat';

function App() {
  return (
    <TransactionProvider>
      <Box bg="gray.50" minH="100vh" py={10} px={4}>
        <Box maxW="1200px" mx="auto">
          <Heading textAlign="center" mb={6}>
            Expense Tracker 💰
          </Heading>

          {/* Month Filter */}
          <MonthFilter />

          <Grid
            templateColumns={{ base: "1fr", lg: "5fr 4fr" }} 
            gap={6}
            alignItems="start"
          >
            {/* Left Column: Balance, Form, and Chart */}
            <Box bg="white" p={6} borderRadius="xl" shadow="md">
              <Balance />
              <TransactionForm />
              <ExpenseChart />
            </Box>

            {/* Right Column: Transaction List & AI Assistant */}
            <Box display="flex" flexDirection="column" gap={6}>
              <Box bg="white" p={6} borderRadius="xl" shadow="md">
                <TransactionList />
              </Box>

              {/* AI Chat placed neatly in the right column */}
              <Box bg="white" p={6} borderRadius="xl" shadow="md">
                <AiChat />
              </Box>
            </Box>
          </Grid>
        </Box>
      </Box>
    </TransactionProvider>
  );
}

export default App;