
import { Box, Skeleton, SkeletonText, VStack, HStack, Card, CardBody } from '@chakra-ui/react'

interface LoadingStateProps {
  type?: 'table' | 'grid' | 'card' | 'skeleton'
  count?: number
}

export function LoadingState({ type = 'skeleton', count = 6 }: LoadingStateProps) {
  if (type === 'table') {
    return (
      <Box p={6}>
        <VStack spacing={4} align="stretch">
          {Array.from({ length: 5 }).map((_, i) => (
            <HStack key={i} spacing={4}>
              <Skeleton height="40px" flex={1} />
              <Skeleton height="40px" flex={1} />
              <Skeleton height="40px" flex={1} />
              <Skeleton height="40px" flex={1} />
            </HStack>
          ))}
        </VStack>
      </Box>
    )
  }

  if (type === 'grid') {
    return (
      <>
        {Array.from({ length: count }).map((_, i) => (
          <Card key={i} bg="gray.900" border="1px solid" borderColor="green.800" boxShadow="dark-lg" borderRadius="xl" overflow="hidden">
            <Skeleton height="200px" />
            <CardBody>
              <SkeletonText noOfLines={3} spacing={2} />
            </CardBody>
          </Card>
        ))}
      </>
    )
  }

  if (type === 'card') {
    return (
      <VStack spacing={4} align="stretch">
        {Array.from({ length: count }).map((_, i) => (
          <Box key={i} p={6} bg="gray.900" borderRadius="xl" border="1px solid" borderColor="green.800" boxShadow="dark-lg">
            <HStack spacing={4} mb={4}>
              <Skeleton w={12} h={12} borderRadius="lg" />
              <VStack align="start" spacing={2} flex={1}>
                <Skeleton height="20px" w="60%" />
                <Skeleton height="16px" w="40%" />
              </VStack>
            </HStack>
            <SkeletonText noOfLines={2} spacing={2} />
          </Box>
        ))}
      </VStack>
    )
  }

  return (
    <VStack spacing={4} align="stretch">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} height="60px" borderRadius="md" />
      ))}
    </VStack>
  )
}
