'use client'

import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  Divider,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { STORAGE_KEYS } from '@/constants'
import { api } from '@/lib/api'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()
  const toast = useToast()
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: ({ username, password }: { username: string; password: string }) =>
      api.login(username, password),
    onSuccess: (data) => {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, data.token)
      queryClient.invalidateQueries()
      toast({
        title: 'Login successful',
        description: `Welcome ${data.username}`,
        status: 'success',
        duration: 4000,
        isClosable: true,
      })
      router.push('/dashboard')
    },
    onError: (err: Error) => {
      toast({
        title: 'Login failed',
        description: err.message || 'Invalid username or password',
        status: 'error',
        duration: 5000,
        isClosable: true,
      })
    },
  })

  return (
    <Box
      minH="100vh"
      display="grid"
      placeItems="center"
      bg="ink.900"
      position="relative"
      overflow="hidden"
      p={4}
    >
      <Box
        position="absolute"
        top="-140px"
        left="-100px"
        w="360px"
        h="360px"
        borderRadius="full"
        bgGradient="radial(brand.500, transparent 70%)"
        opacity={0.3}
        pointerEvents="none"
      />
      <Box
        position="absolute"
        bottom="-160px"
        right="-120px"
        w="420px"
        h="420px"
        borderRadius="full"
        bgGradient="radial(whiteAlpha.400, transparent 70%)"
        opacity={0.12}
        pointerEvents="none"
      />

      <Card
        maxW="lg"
        w="full"
        borderRadius="3xl"
        border="1px solid"
        borderColor="whiteAlpha.300"
        bg="rgba(10, 15, 12, 0.8)"
        backdropFilter="blur(10px)"
      >
        <Box
          p={8}
          borderBottom="1px solid"
          borderColor="whiteAlpha.200"
          bgGradient="linear(120deg, rgba(43, 219, 97, 0.28), rgba(12, 20, 16, 0.2))"
        >
          <VStack spacing={3} align="start">
            <Badge colorScheme="green" px={3} py={1} borderRadius="full">
              Secure Access
            </Badge>
            <Heading size="lg">Sign In To Aether Panel</Heading>
            <Text color="whiteAlpha.800">
              Use your test account credentials to continue
            </Text>
          </VStack>
        </Box>

        <CardBody p={8}>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              mutation.mutate({ username, password })
            }}
          >
            <VStack spacing={6}>
              <FormControl isRequired>
                <FormLabel color="white">Username</FormLabel>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel color="white">Password</FormLabel>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                />
              </FormControl>
              <Button
                type="submit"
                colorScheme="green"
                width="full"
                size="lg"
                isLoading={mutation.isPending}
                borderRadius="xl"
                fontWeight="700"
              >
                Enter Dashboard
              </Button>
            </VStack>
          </form>

          <Divider my={6} borderColor="whiteAlpha.200" />

          <VStack align="stretch" spacing={3} fontSize="sm">
            <HStack>
              <Badge colorScheme="green">Username</Badge>
              <Text color="white">emilys</Text>
            </HStack>
            <HStack>
              <Badge colorScheme="green">Password</Badge>
              <Text color="white">emilyspass</Text>
            </HStack>
          </VStack>
        </CardBody>
      </Card>
    </Box>
  )
}

