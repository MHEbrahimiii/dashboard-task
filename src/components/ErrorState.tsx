

import {
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Button,
  Text,
} from '@chakra-ui/react'

interface ErrorStateProps {
  error: Error | string
  onRetry?: () => void
  title?: string
}

export function ErrorState({
  error,
  onRetry,
  title = 'Error loading data',
}: ErrorStateProps) {
  const errorMessage = typeof error === 'string' ? error : error.message

  return (
    <Alert
      status="error"
      bg="gray.900"
      color="white"
      border="1px solid"
      borderColor="green.800"
      borderRadius="xl"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      textAlign="center"
      py={8}
      px={6}
    >
      <AlertIcon boxSize="40px" mr={0} />
      <AlertTitle mt={4} mb={2} fontSize="lg">
        {title}
      </AlertTitle>
      <AlertDescription maxWidth="sm" mb={4}>
        <Text color="whiteAlpha.700">{errorMessage}</Text>
      </AlertDescription>
      {onRetry && (
        <Button colorScheme="green" variant="outline" onClick={onRetry} mt={2}>
          Retry
        </Button>
      )}
    </Alert>
  )
}
