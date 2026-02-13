'use client'

import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  Heading,
  HStack,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  SimpleGrid,
  Skeleton,
  SkeletonText,
  Text,
  VStack,
} from '@chakra-ui/react'
import { useMemo, useState } from 'react'
import DashboardLayout from '@/components/Layout'
import { api, Product } from '@/lib/api'
import { ErrorState } from '@/components/ErrorState'
import { EmptyState } from '@/components/EmptyState'
import { DEFAULT_LIMITS, QUERY_CONFIG, QUERY_KEYS } from '@/constants'
import { useApiQuery } from '@/hooks/useApiQuery'

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const { data, isLoading, error, refetch } = useApiQuery({
    queryKey: [QUERY_KEYS.PRODUCTS],
    queryFn: () => api.getProducts(DEFAULT_LIMITS.PRODUCTS),
    retry: QUERY_CONFIG.RETRY,
    retryDelay: QUERY_CONFIG.RETRY_DELAY,
  })

  const categories = useMemo(() => {
    if (!data?.products) return []
    return Array.from(new Set(data.products.map((p: Product) => p.category)))
  }, [data])

  const filteredProducts = useMemo(() => {
    if (!data?.products) return []
    let filtered = data.products

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p: Product) => p.category === selectedCategory)
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (p: Product) =>
          p.title.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [data, searchQuery, selectedCategory])

  return (
    <DashboardLayout>
      <VStack spacing={6} align="stretch">
        <Flex justify="space-between" align="center" flexWrap="wrap" gap={4}>
          <Box>
            <Heading size="xl" mb={2}>
              Product Atlas
            </Heading>
            <Text color="whiteAlpha.800">
              Filter catalog items and monitor pricing snapshots
            </Text>
          </Box>
          <Badge colorScheme="green" fontSize="md" px={3} py={1}>
            {filteredProducts.length} products
          </Badge>
        </Flex>

        <Card borderRadius="2xl">
          <CardBody>
            <HStack spacing={4} flexWrap="wrap">
              <InputGroup flex={1} minW="220px">
                <InputLeftElement pointerEvents="none">
                  <Text fontSize="xs" fontWeight="700" letterSpacing="0.08em" color="white">
                    FIND
                  </Text>
                </InputLeftElement>
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  pl={16}
                />
              </InputGroup>
              <Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                maxW="220px"
              >
                <option value="all">All Categories</option>
                {categories.map((cat: string) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </Select>
              {(searchQuery || selectedCategory !== 'all') && (
                <Button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('all')
                  }}
                  variant="outline"
                  colorScheme="green"
                >
                  Clear
                </Button>
              )}
            </HStack>
          </CardBody>
        </Card>

        {isLoading ? (
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} borderRadius="2xl" overflow="hidden">
                <Skeleton height="200px" />
                <CardBody>
                  <SkeletonText noOfLines={3} spacing={2} />
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        ) : error ? (
          <ErrorState error={error} onRetry={() => refetch()} />
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            icon="[]"
            title="No products found"
            description={
              searchQuery || selectedCategory !== 'all'
                ? 'Adjust your filters and try again.'
                : 'No products available at the moment.'
            }
            actionLabel="Clear Filters"
            onAction={() => {
              setSearchQuery('')
              setSelectedCategory('all')
            }}
          />
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
            {filteredProducts.map((product: Product) => (
              <Card
                key={product.id}
                borderRadius="2xl"
                overflow="hidden"
                _hover={{ boxShadow: '0 22px 46px rgba(0, 0, 0, 0.45)', borderColor: 'brand.400', transform: 'translateY(-3px)' }}
                transition="all 0.25s ease"
              >
                <Box h="200px" bg="whiteAlpha.100" position="relative" overflow="hidden">
                  {product.thumbnail ? (
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      w="full"
                      h="full"
                      objectFit="cover"
                    />
                  ) : (
                    <Box
                      w="full"
                      h="full"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Text fontSize="sm" letterSpacing="0.08em" fontWeight="700" color="white">
                        NO IMAGE
                      </Text>
                    </Box>
                  )}
                  {product.discountPercentage ? (
                    <Badge colorScheme="green" position="absolute" top={2} right={2} fontSize="xs">
                      {Math.round(product.discountPercentage)}% OFF
                    </Badge>
                  ) : null}
                </Box>
                <CardBody>
                  <VStack align="stretch" spacing={3}>
                    <Box>
                      <Heading size="sm" mb={2} color="white" noOfLines={2}>
                        {product.title}
                      </Heading>
                      <Badge colorScheme="green" variant="subtle" fontSize="xs">
                        {product.category}
                      </Badge>
                    </Box>
                    <HStack justify="space-between" align="center">
                      <VStack align="start" spacing={0}>
                        <Text fontSize="xl" fontWeight="bold" color="white">
                          ${product.price}
                        </Text>
                        {product.rating ? (
                          <Text fontSize="xs" color="whiteAlpha.700">
                            Rating {product.rating}
                          </Text>
                        ) : null}
                      </VStack>
                      {product.stock !== undefined ? (
                        <Badge colorScheme={product.stock > 10 ? 'green' : 'orange'} fontSize="xs">
                          {product.stock} in stock
                        </Badge>
                      ) : null}
                    </HStack>
                    <Text fontSize="xs" color="whiteAlpha.700">
                      Product ID {product.id}
                    </Text>
                  </VStack>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        )}
      </VStack>
    </DashboardLayout>
  )
}
