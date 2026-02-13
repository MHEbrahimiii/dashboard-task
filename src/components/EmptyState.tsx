

import { Box, Text, VStack, Button } from '@chakra-ui/react'

interface EmptyStateProps {
  icon?: string
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({
  icon = '📭',
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <Box
      textAlign="center"
      py={12}
      px={6}
      bg="blackAlpha.500"
      borderRadius="xl"
      border="1px dashed"
      borderColor="green.700"
    >
      <VStack spacing={4}>
        <Text fontSize="5xl">{icon}</Text>
        <VStack spacing={2}>
          <Text fontSize="lg" fontWeight="semibold" color="white">
            {title}
          </Text>
          {description && (
            <Text fontSize="sm" color="whiteAlpha.700" maxW="md">
              {description}
            </Text>
          )}
        </VStack>
        {actionLabel && onAction && (
          <Button colorScheme="green" onClick={onAction} mt={4}>
            {actionLabel}
          </Button>
        )}
      </VStack>
    </Box>
  )
}
