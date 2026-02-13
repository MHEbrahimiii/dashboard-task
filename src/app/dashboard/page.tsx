'use client'

import {
  Badge,
  Box,
  Card,
  CardBody,
  Divider,
  Heading,
  HStack,
  SimpleGrid,
  Skeleton,
  Stat,
  StatHelpText,
  StatLabel,
  StatNumber,
  Text,
  VStack,
} from '@chakra-ui/react'
import { useMemo } from 'react'
import DashboardLayout from '@/components/Layout'
import { ErrorState } from '@/components/ErrorState'
import { QUERY_KEYS, QUERY_CONFIG } from '@/constants'
import { api } from '@/lib/api'
import { useApiQuery } from '@/hooks/useApiQuery'

export default function DashboardPage() {
  const { data, isLoading, error, refetch } = useApiQuery({
    queryKey: [QUERY_KEYS.DASHBOARD_STATS],
    queryFn: () => api.getDashboardStats(),
    retry: QUERY_CONFIG.RETRY,
    retryDelay: QUERY_CONFIG.RETRY_DELAY,
  })

  const stats = useMemo(() => {
    if (!data) return []

    const categories = new Set(data.products?.products?.map((p) => p.category) || [])
    const avgPrice = data.products?.products?.length
      ? Math.round(
          data.products.products.reduce((acc, p) => acc + p.price, 0) /
            data.products.products.length
        )
      : 0

    return [
      { label: 'Total Users', value: data.users?.total || 0, change: '+12%', code: 'USR' },
      { label: 'Total Products', value: data.products?.total || 0, change: '+8%', code: 'PRD' },
      { label: 'Categories', value: categories.size, change: '+3', code: 'CAT' },
      { label: 'Avg Price', value: `$${avgPrice}`, change: '+5%', code: 'AVG' },
    ]
  }, [data])

  const activities = [
    { title: 'New user registered', time: '5 minutes ago', type: 'NEW', code: 'USR' },
    { title: 'New product added', time: '15 minutes ago', type: 'UPDATE', code: 'PRD' },
    { title: 'System updated', time: '1 hour ago', type: 'SYSTEM', code: 'SYS' },
  ]

  if (error) {
    return (
      <DashboardLayout>
        <ErrorState error={error} onRetry={() => refetch()} />
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <VStack spacing={6} align="stretch">
        <Box>
          <Heading size="xl" mb={2} color="white">
            Control Overview
          </Heading>
          <Text color="whiteAlpha.800" fontSize="lg">
            Metrics, catalog health, and latest platform operations
          </Text>
        </Box>

        {isLoading ? (
          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} borderRadius="2xl">
                <CardBody>
                  <Skeleton height="120px" />
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
            {stats.map((stat, index) => (
              <Card
                key={index}
                borderRadius="2xl"
                _hover={{ boxShadow: '0 22px 46px rgba(0, 0, 0, 0.45)', borderColor: 'brand.400', transform: 'translateY(-3px)' }}
                transition="all 0.25s ease"
              >
                <CardBody>
                  <HStack justify="space-between" mb={4}>
                    <Box
                      px={3}
                      py={2}
                      borderRadius="lg"
                      bg="whiteAlpha.100"
                      border="1px solid"
                      borderColor="whiteAlpha.300"
                    >
                      <Text fontSize="xs" fontWeight="700" letterSpacing="0.08em" color="white">
                        {stat.code}
                      </Text>
                    </Box>
                    <Badge colorScheme="green" fontSize="xs">
                      {stat.change}
                    </Badge>
                  </HStack>
                  <Stat>
                    <StatLabel color="whiteAlpha.800" fontSize="sm" fontWeight="medium">
                      {stat.label}
                    </StatLabel>
                    <StatNumber fontSize="2xl" fontWeight="bold" color="white" mt={2}>
                      {stat.value}
                    </StatNumber>
                    <StatHelpText mt={2} fontSize="xs" color="whiteAlpha.700">
                      vs last month
                    </StatHelpText>
                  </Stat>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        )}

        <Card borderRadius="2xl">
          <CardBody>
            <Heading size="md" mb={4} color="white">
              Recent Activity
            </Heading>
            <Divider mb={4} borderColor="whiteAlpha.200" />
            <VStack spacing={4} align="stretch">
              {activities.map((item) => (
                <HStack key={item.title} justify="space-between" p={3} bg="whiteAlpha.50" borderRadius="xl" border="1px solid" borderColor="whiteAlpha.200">
                  <HStack spacing={3}>
                    <Box
                      px={3}
                      py={2}
                      borderRadius="lg"
                      bg="whiteAlpha.100"
                      border="1px solid"
                      borderColor="whiteAlpha.300"
                    >
                      <Text fontSize="xs" fontWeight="700" letterSpacing="0.08em" color="white">
                        {item.code}
                      </Text>
                    </Box>
                    <VStack align="start" spacing={0}>
                      <Text fontWeight="semibold" fontSize="sm" color="white">
                        {item.title}
                      </Text>
                      <Text fontSize="xs" color="whiteAlpha.700">
                        {item.time}
                      </Text>
                    </VStack>
                  </HStack>
                  <Badge colorScheme="green">{item.type}</Badge>
                </HStack>
              ))}
            </VStack>
          </CardBody>
        </Card>
      </VStack>
    </DashboardLayout>
  )
}
