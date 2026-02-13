'use client'

import {
  Avatar,
  Badge,
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  Heading,
  HStack,
  IconButton,
  Link,
  Text,
  VStack,
  useDisclosure,
  useToast,
} from '@chakra-ui/react'
import { ReactNode, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { STORAGE_KEYS } from '@/constants'

const SIDEBAR_WIDTH = '300px'

interface NavItemProps {
  href: string
  icon: string
  children: ReactNode
}

function NavItem({ href, icon, children }: NavItemProps) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      w="full"
      display="flex"
      alignItems="center"
      gap={3}
      px={4}
      py={3}
      borderRadius="xl"
      bg={isActive ? 'whiteAlpha.200' : 'transparent'}
      color="whiteAlpha.900"
      border="1px solid"
      borderColor={isActive ? 'brand.400' : 'transparent'}
      _hover={{
        bg: 'whiteAlpha.100',
        color: 'white',
        transform: 'translateX(4px)',
      }}
      transition="all 0.2s ease"
      fontWeight={isActive ? 'semibold' : 'normal'}
    >
      <Text fontSize="sm" fontWeight="700" textTransform="uppercase" letterSpacing="0.08em" color="white">
        {icon}
      </Text>
      <Text>{children}</Text>
    </Link>
  )
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter()
  const toast = useToast()
  const { isOpen, onOpen, onClose } = useDisclosure()

  const token = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) : null

  useEffect(() => {
    if (!token) {
      toast({ title: 'Please login', status: 'warning', duration: 4000 })
      router.replace('/login')
    }
  }, [token, router, toast])

  if (!token) return null

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN)
    toast({ title: 'Logged out successfully', status: 'success', duration: 4000 })
    router.replace('/login')
  }

  const sidebarContent = (
    <Box
      w={SIDEBAR_WIDTH}
      bgGradient="linear(160deg, rgba(11,16,13,0.95), rgba(7,11,9,0.95))"
      color="white"
      display="flex"
      flexDirection="column"
      h="100%"
      borderRight="1px solid"
      borderColor="whiteAlpha.200"
      backdropFilter="blur(10px)"
    >
      <Box p={7} borderBottom="1px solid" borderColor="whiteAlpha.200">
        <Heading size="lg" mb={2} textTransform="uppercase" letterSpacing="0.08em">
          Dashboard
        </Heading>
        <Text fontSize="sm" color="whiteAlpha.800">
          Bahman Sabz
        </Text>
      </Box>

      <VStack spacing={2} p={4} flex={1} align="stretch">
        <NavItem href="/dashboard" icon="OVR">
          Overview
        </NavItem>
        <NavItem href="/users" icon="USR">
          People
        </NavItem>
        <NavItem href="/products" icon="CAT">
          Catalog
        </NavItem>
      </VStack>

      <Box p={4} borderTop="1px solid" borderColor="whiteAlpha.200">
        <HStack mb={4} p={3} bg="whiteAlpha.100" borderRadius="xl" border="1px solid" borderColor="whiteAlpha.200">
          <Avatar size="sm" bg="brand.500" color="white" />
          <Box flex={1}>
            <Text fontSize="sm" fontWeight="semibold">
              System User
            </Text>
            <Text fontSize="xs" color="whiteAlpha.800">
              Online
            </Text>
          </Box>
          <Badge colorScheme="green" fontSize="xs">
            Active
          </Badge>
        </HStack>
        <Button
          w="full"
          colorScheme="green"
          variant="outline"
          onClick={handleLogout}
          _hover={{ bg: 'whiteAlpha.200', color: 'white' }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  )

  return (
    <Flex minH="100vh" bg="ink.900" position="relative">
      <Box
        position="fixed"
        top="-140px"
        right="-100px"
        w="360px"
        h="360px"
        borderRadius="full"
        bgGradient="radial(brand.500, transparent 70%)"
        opacity={0.25}
        pointerEvents="none"
      />
      <Box
        position="fixed"
        bottom="-180px"
        left="-80px"
        w="400px"
        h="400px"
        borderRadius="full"
        bgGradient="radial(whiteAlpha.300, transparent 70%)"
        opacity={0.1}
        pointerEvents="none"
      />

      <Box
        display={{ base: 'none', md: 'flex' }}
        position="fixed"
        top={0}
        left={0}
        h="100vh"
        zIndex={10}
        overflowY="auto"
      >
        {sidebarContent}
      </Box>

      <Box display={{ base: 'block', md: 'none' }} position="fixed" top={0} left={0} right={0} zIndex={20}>
        <HStack justify="space-between" p={4} bg="rgba(5, 9, 7, 0.85)" borderBottom="1px solid" borderColor="whiteAlpha.200" backdropFilter="blur(8px)">
          <Heading size="sm" textTransform="uppercase" letterSpacing="0.07em">
            Aether Panel
          </Heading>
          <IconButton
            aria-label="Open menu"
            icon={
              <Text fontSize="sm" fontWeight="700" textTransform="uppercase" letterSpacing="0.07em" color="white">
                Menu
              </Text>
            }
            variant="outline"
            colorScheme="green"
            onClick={onOpen}
          />
        </HStack>
      </Box>

      <Drawer isOpen={isOpen} placement="left" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent bg="transparent" boxShadow="none">
          <DrawerCloseButton mt={1} color="white" />
          <DrawerBody p={0}>{sidebarContent}</DrawerBody>
        </DrawerContent>
      </Drawer>

      <Box flex={1} minH="100vh" ml={{ base: 0, md: SIDEBAR_WIDTH }}>
        <Box maxW="7xl" mx="auto" p={{ base: 4, md: 8 }} pt={{ base: 20, md: 8 }}>
          {children}
        </Box>
      </Box>
    </Flex>
  )
}
