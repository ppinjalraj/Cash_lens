 import React, { useState } from "react";
import {
  Box,
  VStack,
  HStack,
  Input,
  Button,
  Text,
  Heading,
  Spinner,
  Badge,
  IconButton,
  Collapse,
  Tooltip,
} from "@chakra-ui/react";
import { ChatIcon, CloseIcon, RepeatIcon } from "@chakra-ui/icons";
import ReactMarkdown from "react-markdown";
import axios from "axios";

export default function AiChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I'm your AI financial assistant. Ask me anything about your expenses!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (textToSend) => {
    const messageText = textToSend || input;
    if (!messageText.trim()) return;

    const userMessage = { role: "user", text: messageText };
    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/ai/chat", {
        message: messageText,
      });
      const aiMessage = { role: "assistant", text: res.data.reply };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Sorry, something went wrong with the AI." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        text: "Chat cleared! How else can I help you with your expenses?",
      },
    ]);
  };

  const quickPrompts = [
    "How much have I spent?",
    "Give me a spending summary",
    "What's my biggest expense?",
  ];

  return (
    <Box w="full">
      {/* Toggle Button */}
      {!isOpen && (
        <Button
          leftIcon={<ChatIcon />}
          bgGradient="linear(to-r, blue.500, teal.400)"
          color="white"
          size="lg"
          borderRadius="xl"
          boxShadow="md"
          onClick={() => setIsOpen(true)}
          w="full"
          py={6}
          _hover={{
            bgGradient: "linear(to-r, blue.600, teal.500)",
            boxShadow: "xl",
            transform: "translateY(-2px)",
          }}
          _active={{
            transform: "translateY(0)",
          }}
          transition="all 0.2s ease-in-out"
        >
          Ask AI Financial Assistant 🤖
        </Button>
      )}

      {/* Expanded Chat Box */}
      <Collapse in={isOpen} animateOpacity>
        <Box
          display="flex"
          flexDirection="column"
          h="480px"
          bg="white"
          borderRadius="xl"
          p={4}
          shadow="md"
          border="1px solid"
          borderColor="gray.200"
        >
          {/* Header with Clear & Close Buttons */}
          <HStack
            justify="space-between"
            mb={3}
            borderBottom="1px solid"
            borderColor="gray.100"
            pb={2}
          >
            <Heading size="sm">🤖 AI Financial Assistant</Heading>
            <HStack spacing={1}>
              <Tooltip label="Clear chat" placement="top">
                <IconButton
                  aria-label="Clear chat"
                  icon={<RepeatIcon />}
                  size="sm"
                  variant="ghost"
                  onClick={clearChat}
                />
              </Tooltip>
              <IconButton
                aria-label="Close chat"
                icon={<CloseIcon />}
                size="sm"
                variant="ghost"
                onClick={() => setIsOpen(false)}
              />
            </HStack>
          </HStack>

          {/* Messages Scroll Area with Markdown Rendering */}
          <VStack
            flex={1}
            overflowY="auto"
            spacing={3}
            align="stretch"
            mb={3}
            p={3}
            bg="gray.50"
            borderRadius="lg"
            border="1px solid"
            borderColor="gray.100"
          >
            {messages.map((msg, idx) => (
              <Box
                key={idx}
                alignSelf={msg.role === "user" ? "flex-end" : "flex-start"}
                bg={msg.role === "user" ? "blue.500" : "white"}
                color={msg.role === "user" ? "white" : "gray.800"}
                px={4}
                py={2.5}
                borderRadius="lg"
                maxW="85%"
                boxShadow="sm"
                border={msg.role === "assistant" ? "1px solid" : "none"}
                borderColor="gray.200"
              >
                {msg.role === "assistant" ? (
                  <Box
                    fontSize="sm"
                    sx={{
                      "p": { mb: 2 },
                      "p:last-child": { mb: 0 },
                      "ul": { pl: 4, mb: 2 },
                      "li": { mb: 1 },
                      "strong": { fontWeight: "bold" },
                    }}
                  >
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </Box>
                ) : (
                  <Text fontSize="sm" whiteSpace="pre-wrap">
                    {msg.text}
                  </Text>
                )}
              </Box>
            ))}

            {loading && (
              <HStack
                alignSelf="flex-start"
                bg="white"
                px={4}
                py={2}
                borderRadius="lg"
                boxShadow="sm"
                border="1px solid"
                borderColor="gray.200"
              >
                <Spinner size="xs" color="blue.500" />
                <Text fontSize="sm" color="gray.500">
                  AI is thinking...
                </Text>
              </HStack>
            )}
          </VStack>

          {/* Quick Suggestion Chips */}
          <HStack
            mb={3}
            overflowX="auto"
            pb={1}
            spacing={2}
            css={{ "&::-webkit-scrollbar": { display: "none" } }}
          >
            {quickPrompts.map((prompt, idx) => (
              <Badge
                key={idx}
                px={3}
                py={1.5}
                borderRadius="full"
                colorScheme="blue"
                variant="subtle"
                cursor="pointer"
                onClick={() => handleSend(prompt)}
                _hover={{ bg: "blue.200" }}
                whiteSpace="nowrap"
              >
                {prompt}
              </Badge>
            ))}
          </HStack>

          {/* Input Form */}
          <HStack
            as="form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <Input
              placeholder="Ask about your expenses..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              isDisabled={loading}
              size="md"
            />
            <Button
              bgGradient="linear(to-r, blue.500, teal.400)"
              color="white"
              type="submit"
              isLoading={loading}
              px={5}
              _hover={{
                bgGradient: "linear(to-r, blue.600, teal.500)",
              }}
            >
              Send
            </Button>
          </HStack>
        </Box>
      </Collapse>
    </Box>
  );
}