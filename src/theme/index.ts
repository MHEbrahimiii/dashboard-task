import { extendTheme, ThemeConfig } from '@chakra-ui/react'

const config: ThemeConfig = {
  initialColorMode: 'dark',
  useSystemColorMode: false,
}

export const theme = extendTheme({
  config,
  fonts: {
    heading: 'var(--font-space-grotesk), var(--font-poppins), sans-serif',
    body: 'var(--font-poppins), sans-serif',
  },
  colors: {
    brand: {
      50: '#eefef3',
      100: '#d3f9df',
      200: '#a8f2be',
      300: '#7deb9d',
      400: '#54e37e',
      500: '#2bdb61',
      600: '#21ae4c',
      700: '#178137',
      800: '#0f5523',
      900: '#082a11',
    },
    ink: {
      900: '#040705',
      800: '#090f0b',
      700: '#0f1712',
      600: '#17211b',
    },
  },
  styles: {
    global: {
      body: {
        color: 'white',
        bg: 'ink.900',
      },
    },
  },
  components: {
    Card: {
      baseStyle: {
        container: {
          bg: 'whiteAlpha.50',
          border: '1px solid',
          borderColor: 'whiteAlpha.200',
          boxShadow: '0 18px 44px rgba(0, 0, 0, 0.35)',
          backdropFilter: 'blur(8px)',
        },
      },
    },
    Input: {
      defaultProps: {
        variant: 'filled',
      },
      variants: {
        filled: {
          field: {
            bg: 'whiteAlpha.100',
            border: '1px solid',
            borderColor: 'whiteAlpha.200',
            color: 'white',
            _hover: {
              bg: 'whiteAlpha.200',
            },
            _placeholder: {
              color: 'whiteAlpha.700',
            },
            _focusVisible: {
              borderColor: 'brand.400',
              boxShadow: '0 0 0 1px var(--chakra-colors-brand-400)',
              bg: 'whiteAlpha.200',
            },
          },
        },
      },
    },
    Select: {
      variants: {
        filled: {
          field: {
            bg: 'whiteAlpha.100',
            border: '1px solid',
            borderColor: 'whiteAlpha.200',
            color: 'white',
            _hover: {
              bg: 'whiteAlpha.200',
            },
            _focusVisible: {
              borderColor: 'brand.400',
              boxShadow: '0 0 0 1px var(--chakra-colors-brand-400)',
              bg: 'whiteAlpha.200',
            },
          },
        },
      },
      defaultProps: {
        variant: 'filled',
      },
    },
    Table: {
      variants: {
        simple: {
          thead: {
            th: {
              color: 'whiteAlpha.900',
              borderColor: 'whiteAlpha.200',
              letterSpacing: '0.03em',
            },
          },
          tbody: {
            tr: {
              borderColor: 'whiteAlpha.200',
            },
          },
          td: {
            borderColor: 'whiteAlpha.200',
            color: 'whiteAlpha.900',
          },
        },
      },
    },
    Badge: {
      baseStyle: {
        fontWeight: '600',
      },
    },
  },
})

