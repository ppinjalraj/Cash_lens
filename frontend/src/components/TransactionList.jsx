//  import { useState } from "react";
// import {
//   Box, Text, VStack, HStack, Badge, Button,
//   Modal, ModalOverlay, ModalContent, ModalHeader,
//   ModalFooter, ModalBody, ModalCloseButton, useDisclosure,
//   FormControl, FormLabel, Input, Select, useToast
// } from "@chakra-ui/react";
// import useTransactions from "../context/useTransactions";

// const TransactionList = () => {
//   const { transactions, deleteTransaction, updateTransaction } = useTransactions();
//   const { isOpen, onOpen, onClose } = useDisclosure();
//   const toast = useToast();

//   // 1. NEW: Search state for typing queries safely
//   const [searchQuery, setSearchQuery] = useState("");

//   // State to hold the data of the transaction being edited
//   const [editingId, setEditingId] = useState(null);
//   const [formData, setFormData] = useState({
//     title: "", amount: "", category: "", type: "expense", date: ""
//   });

//   const handleEditClick = (transaction) => {
//     setEditingId(transaction._id);
//     setFormData({
//       title: transaction.title,
//       amount: transaction.amount,
//       category: transaction.category,
//       type: transaction.type,
//       date: transaction.date ? new Date(transaction.date).toISOString().split("T")[0] : "",
//     });
//     onOpen();
//   };

//   const handleUpdate = () => {
//     const numericAmount = parseFloat(formData.amount);
//     if (!formData.title || isNaN(numericAmount) || numericAmount <= 0) {
//       toast({ title: "Invalid input", status: "warning", duration: 3000 });
//       return;
//     }

//     updateTransaction(editingId, { ...formData, amount: numericAmount });
//     toast({ title: "Transaction Updated", status: "success", duration: 3000 });
//     onClose();
//   };

//   // 2. NEW: Filter transactions safely based on search text (matches title or category)
//   const safeTransactions = Array.isArray(transactions) ? transactions : [];
//   const filteredTransactions = safeTransactions.filter((transaction) => {
//     const query = searchQuery.toLowerCase();
//     const titleMatch = transaction.title?.toLowerCase().includes(query) || false;
//     const categoryMatch = transaction.category?.toLowerCase().includes(query) || false;
//     return titleMatch || categoryMatch;
//   });

//   return (
//     <VStack spacing={4} mt={6} w="full">
      
//       {/* 3. NEW: Search Bar Input Box */}
//       <FormControl w="full">
//         <Input
//           placeholder="🔍 Search transactions by title or category..."
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           bg="white"
//         />
//       </FormControl>

//       {filteredTransactions.length === 0 ? (
//         <Text color="gray.500">No matching transactions found.</Text>
//       ) : (
//         filteredTransactions.map((transaction) => (
//           <HStack key={transaction._id} w="full" justify="space-between" p={3} borderWidth={1} borderRadius="md" shadow="sm" bg="white">
//             <Box>
//               <Text fontWeight="bold">{transaction.title}</Text>
//               <Text fontSize="sm" color="gray.500">
//                 {new Date(transaction.date).toLocaleDateString()} • {transaction.category}
//               </Text>
//             </Box>
//             <HStack>
//               <Badge colorScheme={transaction.type === "income" ? "green" : "red"} fontSize="0.9em" p={1}>
//                 {transaction.type === "income" ? "+" : "-"}₹{transaction.amount.toFixed(2)}
//               </Badge>
              
//               <Button size="sm" colorScheme="blue" variant="ghost" onClick={() => handleEditClick(transaction)}>
//                 Edit
//               </Button>
              
//               <Button size="sm" colorScheme="red" variant="ghost" onClick={() => deleteTransaction(transaction._id)}>
//                 X
//               </Button>
//             </HStack>
//           </HStack>
//         ))
//       )}

//       {/* Edit Popup Modal */}
//       <Modal isOpen={isOpen} onClose={onClose}>
//         <ModalOverlay />
//         <ModalContent>
//           <ModalHeader>Edit Transaction</ModalHeader>
//           <ModalCloseButton />
//           <ModalBody>
//             <FormControl mb={3}>
//               <FormLabel>Type</FormLabel>
//               <Select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
//                 <option value="expense">Expense</option>
//                 <option value="income">Income</option>
//               </Select>
//             </FormControl>
            
//             <FormControl mb={3}>
//               <FormLabel>Title</FormLabel>
//               <Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
//             </FormControl>
            
//             <FormControl mb={3}>
//               <FormLabel>Amount</FormLabel>
//               <Input type="number" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} />
//             </FormControl>
            
//             <FormControl mb={3}>
//               <FormLabel>Date</FormLabel>
//               <Input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
//             </FormControl>
//           </ModalBody>
          
//           <ModalFooter>
//             <Button colorScheme="blue" mr={3} onClick={handleUpdate}>Save Changes</Button>
//             <Button onClick={onClose}>Cancel</Button>
//           </ModalFooter>
//         </ModalContent>
//       </Modal>
//     </VStack>
//   );
// };

// export default TransactionList;
import { useState } from "react";
import {
  Box, Text, VStack, HStack, Badge, Button,
  Modal, ModalOverlay, ModalContent, ModalHeader,
  ModalFooter, ModalBody, ModalCloseButton, useDisclosure,
  FormControl, FormLabel, Input, Select, useToast,
  AlertDialog, AlertDialogOverlay, AlertDialogContent,
  AlertDialogHeader, AlertDialogBody, AlertDialogFooter
} from "@chakra-ui/react";
import useTransactions from "../context/useTransactions";

const TransactionList = () => {
  const { transactions, deleteTransaction, updateTransaction } = useTransactions();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  // Delete confirmation dialog
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const [searchQuery, setSearchQuery] = useState("");

  // Transaction being edited
  const [editingId, setEditingId] = useState(null);

  // Transaction being deleted
  const [deletingId, setDeletingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "", amount: "", category: "", type: "expense", date: ""
  });

  const handleEditClick = (transaction) => {
    setEditingId(transaction._id);

    setFormData({
      title: transaction.title,
      amount: transaction.amount,
      category: transaction.category,
      type: transaction.type,
      date: transaction.date
        ? new Date(transaction.date).toISOString().split("T")[0]
        : "",
    });

    onOpen();
  };

  const handleUpdate = () => {
    const numericAmount = parseFloat(formData.amount);

    if (!formData.title || isNaN(numericAmount) || numericAmount <= 0) {
      toast({
        title: "Invalid input",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    updateTransaction(editingId, {
      ...formData,
      amount: numericAmount
    });

    toast({
      title: "Transaction Updated",
      status: "success",
      duration: 3000,
      isClosable: true,
    });

    onClose();
  };

  // Open delete confirmation
  const handleDeleteClick = (id) => {
    setDeletingId(id);
    onDeleteOpen();
  };

  // Confirm deletion
  const handleDeleteConfirm = async () => {
    try {
      await deleteTransaction(deletingId);

      toast({
        title: "Transaction Deleted",
        description: "The transaction was deleted successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch{
      toast({
        title: "Delete Failed",
        description: "Unable to delete the transaction.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }

    setDeletingId(null);
    onDeleteClose();
  };

  const safeTransactions = Array.isArray(transactions)
    ? transactions
    : [];

  const filteredTransactions = safeTransactions.filter((transaction) => {
    const query = searchQuery.toLowerCase();

    const titleMatch =
      transaction.title?.toLowerCase().includes(query) || false;

    const categoryMatch =
      transaction.category?.toLowerCase().includes(query) || false;

    return titleMatch || categoryMatch;
  });

  return (
    <VStack spacing={4} mt={6} w="full">

      {/* Search Bar */}
      <FormControl w="full">
        <Input
          placeholder="🔍 Search transactions by title or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          bg="white"
        />
      </FormControl>

      {filteredTransactions.length === 0 ? (
        <Text color="gray.500">
          No matching transactions found.
        </Text>
      ) : (
        filteredTransactions.map((transaction) => (
          <HStack
            key={transaction._id}
            w="full"
            justify="space-between"
            p={3}
            borderWidth={1}
            borderRadius="md"
            shadow="sm"
            bg="white"
          >
            <Box>
              <Text fontWeight="bold">
                {transaction.title}
              </Text>

              <Text fontSize="sm" color="gray.500">
                {new Date(transaction.date).toLocaleDateString()} •{" "}
                {transaction.category}
              </Text>
            </Box>

            <HStack>
              <Badge
                colorScheme={
                  transaction.type === "income" ? "green" : "red"
                }
                fontSize="0.9em"
                p={1}
              >
                {transaction.type === "income" ? "+" : "-"}₹
                {transaction.amount.toFixed(2)}
              </Badge>

              <Button
                size="sm"
                colorScheme="blue"
                variant="ghost"
                onClick={() => handleEditClick(transaction)}
              >
                Edit
              </Button>

              <Button
                size="sm"
                colorScheme="red"
                variant="ghost"
                onClick={() => handleDeleteClick(transaction._id)}
              >
                X
              </Button>
            </HStack>
          </HStack>
        ))
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        isOpen={isDeleteOpen}
        leastDestructiveRef={undefined}
        onClose={onDeleteClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Delete Transaction
            </AlertDialogHeader>

            <AlertDialogBody>
              Are you sure you want to delete this transaction?
              This action cannot be undone.
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button onClick={onDeleteClose}>
                Cancel
              </Button>

              <Button
                colorScheme="red"
                onClick={handleDeleteConfirm}
                ml={3}
              >
                Delete
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>

      {/* Edit Popup Modal */}
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />

        <ModalContent>
          <ModalHeader>Edit Transaction</ModalHeader>
          <ModalCloseButton />

          <ModalBody>
            <FormControl mb={3}>
              <FormLabel>Type</FormLabel>

              <Select
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value
                  })
                }
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </Select>
            </FormControl>

            <FormControl mb={3}>
              <FormLabel>Title</FormLabel>

              <Input
                value={formData.title}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: e.target.value
                  })
                }
              />
            </FormControl>

            <FormControl mb={3}>
              <FormLabel>Amount</FormLabel>

              <Input
                type="number"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    amount: e.target.value
                  })
                }
              />
            </FormControl>

            <FormControl mb={3}>
              <FormLabel>Date</FormLabel>

              <Input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    date: e.target.value
                  })
                }
              />
            </FormControl>
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="blue"
              mr={3}
              onClick={handleUpdate}
            >
              Save Changes
            </Button>

            <Button onClick={onClose}>
              Cancel
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

    </VStack>
  );
};

export default TransactionList;