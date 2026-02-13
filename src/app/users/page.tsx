'use client'

import {
  Badge,
  Box,
  Card,
  CardBody,
  Flex,
  Heading,
  HStack,
  Input,
  InputGroup,
  InputLeftElement,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Text,
  VStack,
  Avatar,
} from '@chakra-ui/react'
import { useMemo, useState } from 'react'
import DashboardLayout from '@/components/Layout'
import { api, User } from '@/lib/api'
import { ErrorState } from '@/components/ErrorState'
import { LoadingState } from '@/components/LoadingState'
import { EmptyState } from '@/components/EmptyState'
import { DEFAULT_LIMITS, QUERY_CONFIG, QUERY_KEYS } from '@/constants'
import { useApiQuery } from '@/hooks/useApiQuery'

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const { data, isLoading, error, refetch } = useApiQuery({
    queryKey: [QUERY_KEYS.USERS],
    queryFn: () => api.getUsers(DEFAULT_LIMITS.USERS),
    retry: QUERY_CONFIG.RETRY,
    retryDelay: QUERY_CONFIG.RETRY_DELAY,
  })

  const filteredUsers = useMemo(() => {
    if (!data?.users) return []
    if (!searchQuery) return data.users

    const query = searchQuery.toLowerCase()
    return data.users.filter(
      (user: User) =>
        user.firstName.toLowerCase().includes(query) ||
        user.lastName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.gender.toLowerCase().includes(query)
    )
  }, [data, searchQuery])

  return (
    <DashboardLayout>
      <VStack spacing={6} align="stretch">
        <Flex justify="space-between" align="center" flexWrap="wrap" gap={4}>
          <Box>
            <Heading size="xl" mb={2}>
              People Directory
            </Heading>
            <Text color="whiteAlpha.800">
              Search and audit account-level details for all users
            </Text>
          </Box>
          <Badge colorScheme="green" fontSize="md" px={3} py={1}>
            {filteredUsers.length} records
          </Badge>
        </Flex>

        <Card borderRadius="2xl">
          <CardBody>
            <InputGroup size="lg">
              <InputLeftElement pointerEvents="none">
                <Text fontSize="xs" fontWeight="700" letterSpacing="0.08em" color="white">
                  SRCH
                </Text>
              </InputLeftElement>
              <Input
                placeholder="Search by name, email, or gender..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                pl={16}
              />
            </InputGroup>
          </CardBody>
        </Card>

        <Card borderRadius="2xl" overflow="hidden">
          <CardBody p={0}>
            {isLoading ? (
              <LoadingState type="table" />
            ) : error ? (
              <Box p={6}>
                <ErrorState error={error} onRetry={() => refetch()} />
              </Box>
            ) : (
              <Box overflowX="auto">
                <Table variant="simple" size="md">
                  <Thead bg="whiteAlpha.100">
                    <Tr>
                      <Th>User</Th>
                      <Th>Email</Th>
                      <Th>Age</Th>
                      <Th>Gender</Th>
                      <Th>Status</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {filteredUsers.length === 0 ? (
                      <Tr>
                        <Td colSpan={5} p={0}>
                          <EmptyState
                            icon="..."
                            title="No users found"
                            description={
                              searchQuery
                                ? 'Try another search phrase.'
                                : 'No users available at the moment.'
                            }
                          />
                        </Td>
                      </Tr>
                    ) : (
                      filteredUsers.map((user: User) => (
                        <Tr key={user.id} _hover={{ bg: 'whiteAlpha.100' }} transition="background 0.2s">
                          <Td>
                            <HStack spacing={3}>
                              <Avatar
                                size="sm"
                                name={`${user.firstName} ${user.lastName}`}
                                src={user.image}
                                bg="brand.500"
                              />
                              <VStack align="start" spacing={0}>
                                <Text fontWeight="semibold" fontSize="sm">
                                  {user.firstName} {user.lastName}
                                </Text>
                                <Text fontSize="xs" color="whiteAlpha.700">
                                  ID {user.id}
                                </Text>
                              </VStack>
                            </HStack>
                          </Td>
                          <Td>
                            <Text fontSize="sm" color="whiteAlpha.900">
                              {user.email}
                            </Text>
                          </Td>
                          <Td>
                            <Badge colorScheme="green" fontSize="xs">
                              {user.age}
                            </Badge>
                          </Td>
                          <Td>
                            <Badge colorScheme="green" variant="subtle" fontSize="xs">
                              {user.gender}
                            </Badge>
                          </Td>
                          <Td>
                            <Badge colorScheme="green" variant="solid" fontSize="xs">
                              Active
                            </Badge>
                          </Td>
                        </Tr>
                      ))
                    )}
                  </Tbody>
                </Table>
              </Box>
            )}
          </CardBody>
        </Card>
      </VStack>
    </DashboardLayout>
  )
}
