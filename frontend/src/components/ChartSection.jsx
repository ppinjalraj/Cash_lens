 import { useState } from "react";
import { Box, Button, ButtonGroup, Heading } from "@chakra-ui/react";
import Chart from "./Chart";
import DetailedChart from "./DetailedChart";

const ChartSection = () => {
  const [view, setView] = useState("pie");

  return (
    <Box mt={8}>
      <Heading size="md" mb={4}>
        {view === "pie" ? "Expense Overview" : "Detailed Comparison"}
      </Heading>

      <ButtonGroup size="sm" mb={4}>
        <Button
          onClick={() => setView("pie")}
          colorScheme={view === "pie" ? "blue" : "gray"}
        >
          Pie Chart
        </Button>

        <Button
          onClick={() => setView("bar")}
          colorScheme={view === "bar" ? "blue" : "gray"}
        >
          Bar Chart
        </Button>
      </ButtonGroup>

      {/* This renders the correct chart based on the button clicked */}
      {view === "pie" ? <Chart /> : <DetailedChart />}
    </Box>
  );
};

export default ChartSection;