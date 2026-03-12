export type TokenCategory = 'color' | 'spacing' | 'typography' | 'layout' | 'radius' | 'border' | 'shadow' | 'motion';

export interface TokenBase<TValue = string> {
  category: TokenCategory;
  name: string;
  value: TValue;
  description: string;
}

export interface TypographyToken
  extends TokenBase<{
    fontFamily: string;
    fontSize: string;
    fontWeight: number;
    lineHeight: string;
    letterSpacing?: string;
  }> {
  category: 'typography';
}

const colorPrimitives = {
  'black-100': '#0C0C0D',
  'black-1000': '#0C0C0D',
  'black-200': '#0C0C0D',
  'black-300': '#0C0C0D',
  'black-400': '#0C0C0D',
  'black-500': '#0C0C0D',
  'black-600': '#0C0C0D',
  'black-700': '#0C0C0D',
  'black-800': '#0C0C0D',
  'black-900': '#0C0C0D',
  'gray-100': '#FFFDFC',
  'gray-1000': '#161515',
  'gray-200': '#F6F5F5',
  'gray-300': '#ECE8E7',
  'gray-400': '#C2BEBD',
  'gray-500': '#928C8C',
  'gray-600': '#4E4D4C',
  'gray-700': '#403E3E',
  'gray-800': '#32302F',
  'gray-900': '#232121',
  'green-100': '#F7FDED',
  'green-1000': '#101C00',
  'green-200': '#E1F2C8',
  'green-300': '#CCE4A9',
  'green-400-vid': '#ABD175',
  'green-500': '#81A84A',
  'green-600': '#62892E',
  'green-700': '#436516',
  'green-800': '#2A4702',
  'green-900': '#182E00',
  'orange-100-vid': '#FFF0EB',
  'orange-1000': '#29110E',
  'orange-200': '#FFE6DE',
  'orange-300': '#F9CFC2',
  'orange-400': '#ECA28E',
  'orange-500-vid-a': '#F8572A',
  'orange-600-aa': '#DD3407',
  'orange-700': '#AF2A07',
  'orange-800': '#7C230B',
  'orange-900': '#4C1B0C',
  'red-100': '#FFF4F4',
  'red-1000': '#300603',
  'red-200': '#FDD3D0',
  'red-300': '#FCB3AD',
  'red-400': '#F4776A',
  'red-500': '#EC221F',
  'red-600': '#C00F0C',
  'red-700': '#900B09',
  'red-800': '#690807',
  'red-900': '#4D0B0A',
  'stone-100': '#FFFAF8',
  'stone-1000': '#262322',
  'stone-200': '#FBEFEB',
  'stone-300': '#E2D1CD',
  'stone-400': '#C6B7B4',
  'stone-500': '#A49A98',
  'stone-600': '#7F7978',
  'stone-700': '#605C5B',
  'stone-800': '#474443',
  'stone-900': '#333130',
  'teal-100': '#F2F8F6',
  'teal-1000': '#141717',
  'teal-200': '#DEECE8',
  'teal-300': '#C9DDD6',
  'teal-400': '#A5B9B0',
  'teal-500': '#6A7A74',
  'teal-600-vid': '#424C48',
  'teal-700': '#363F3C',
  'teal-800': '#2B322F',
  'teal-900': '#1D2321',
  'white-100': '#FFFFFF',
  'white-1000': '#FFFFFF',
  'white-200': '#FFFFFF',
  'white-300': '#FFFFFF',
  'white-400': '#FFFFFF',
  'white-500': '#FFFFFF',
  'white-600': '#FFFFFF',
  'white-700': '#FFFFFF',
  'white-800': '#FFFFFF',
  'white-900': '#FFFFFF',
  'yellow-100': '#FFFBEB',
  'yellow-1000': '#401B01',
  'yellow-200': '#FFF1C2',
  'yellow-300': '#FFE8A3',
  'yellow-400': '#E8B931',
  'yellow-500': '#E5A000',
  'yellow-600': '#BF6A02',
  'yellow-700': '#975102',
  'yellow-800': '#682D03',
  'yellow-900': '#522504',
} as const;

const colorSemantic = {
  'background-body-color': colorPrimitives['gray-100'],
  'background-brand-default': colorPrimitives['orange-500-vid-a'],
  'background-brand-default-hover': colorPrimitives['orange-700'],
  'background-danger-default': colorPrimitives['red-500'],
  'background-danger-hover': colorPrimitives['red-600'],
  'background-danger-secondary': colorPrimitives['red-100'],
  'background-danger-secondary-hover': colorPrimitives['red-200'],
  'background-default-default': colorPrimitives['gray-100'],
  'background-default-default-hover': colorPrimitives['orange-200'],
  'background-default-secondary': colorPrimitives['stone-100'],
  'background-default-secondary-hover': colorPrimitives['orange-300'],
  'background-default-tertiary': colorPrimitives['orange-100-vid'],
  'background-default-tertiary-hover': colorPrimitives['orange-200'],
  'background-disabled-default': colorPrimitives['gray-200'],
  'background-neutral-default': colorPrimitives['white-1000'],
  'background-neutral-hover': colorPrimitives['stone-100'],
  'background-neutral-secondary': colorPrimitives['gray-600'],
  'background-neutral-secondary-hover': colorPrimitives['gray-700'],
  'background-positive-default': colorPrimitives['green-600'],
  'background-positive-hover': colorPrimitives['green-700'],
  'background-positive-secondary': colorPrimitives['green-100'],
  'background-positive-secondary-hover': colorPrimitives['green-200'],
  'background-utilities-overlay': colorPrimitives['black-400'],
  'background-warning-default': colorPrimitives['yellow-400'],
  'background-warning-hover': colorPrimitives['yellow-500'],
  'background-warning-secondary': colorPrimitives['yellow-100'],
  'background-warning-secondary-hover': colorPrimitives['yellow-200'],
  'border-brand-default': colorPrimitives['orange-500-vid-a'],
  'border-brand-default-hover': colorPrimitives['orange-700'],
  'border-danger-default': colorPrimitives['red-600'],
  'border-danger-secondary': colorPrimitives['red-400'],
  'border-default-default': colorPrimitives['stone-300'],
  'border-default-default-hover': colorPrimitives['orange-400'],
  'border-default-secondary': colorPrimitives['orange-400'],
  'border-disabled-default': colorPrimitives['gray-300'],
  'border-neutral-default': colorPrimitives['gray-300'],
  'border-neutral-secondary': colorPrimitives['gray-500'],
  'border-neutral-tertiary': colorPrimitives['teal-800'],
  'border-positive-default': colorPrimitives['green-600'],
  'border-positive-secondary': colorPrimitives['green-200'],
  'border-warning-default': colorPrimitives['yellow-800'],
  'border-warning-secondary': colorPrimitives['yellow-600'],
  'icon-brand-default': colorPrimitives['orange-600-aa'],
  'icon-brand-on-brand': colorPrimitives['white-1000'],
  'icon-danger-default': colorPrimitives['red-700'],
  'icon-danger-on-danger': colorPrimitives['white-1000'],
  'icon-danger-on-danger-secondary': colorPrimitives['red-700'],
  'icon-danger-secondary': colorPrimitives['red-600'],
  'icon-default-default': colorPrimitives['teal-800'],
  'icon-default-secondary': colorPrimitives['stone-700'],
  'icon-default-tertiary': colorPrimitives['stone-600'],
  'icon-disabled-default': colorPrimitives['gray-400'],
  'icon-disabled-on-disabled': colorPrimitives['gray-400'],
  'icon-disabled-on-disabled-aa': colorPrimitives['stone-700'],
  'icon-neutral-default': colorPrimitives['gray-700'],
  'icon-neutral-on-neutral-secondary': colorPrimitives['white-1000'],
  'icon-neutral-secondary': colorPrimitives['gray-600'],
  'icon-neutral-tertiary': colorPrimitives['gray-500'],
  'icon-positive-default': colorPrimitives['green-900'],
  'icon-positive-on-positive': colorPrimitives['white-1000'],
  'icon-positive-on-positive-secondary': colorPrimitives['green-900'],
  'icon-positive-secondary': colorPrimitives['green-800'],
  'icon-warning-default': colorPrimitives['yellow-800'],
  'icon-warning-on-warning': colorPrimitives['white-1000'],
  'icon-warning-on-warning-secondary': colorPrimitives['yellow-900'],
  'icon-warning-secondary': colorPrimitives['yellow-600'],
  'text-brand-default': colorPrimitives['orange-600-aa'],
  'text-brand-on-brand': colorPrimitives['white-1000'],
  'text-brand-on-secondary-and-tertiary': colorPrimitives['orange-700'],
  'text-danger-default': colorPrimitives['red-700'],
  'text-danger-on-danger': colorPrimitives['white-1000'],
  'text-danger-on-danger-secondary': colorPrimitives['red-700'],
  'text-danger-on-danger-secondary-secondary': colorPrimitives['black-500'],
  'text-danger-secondary': colorPrimitives['red-600'],
  'text-default-default': colorPrimitives['teal-800'],
  'text-default-secondary': colorPrimitives['teal-600-vid'],
  'text-default-tertiary': colorPrimitives['stone-600'],
  'text-disabled-default': colorPrimitives['gray-400'],
  'text-disabled-on-disabled': colorPrimitives['gray-400'],
  'text-disabled-on-disabled-aa': colorPrimitives['stone-700'],
  'text-neutral-default': colorPrimitives['gray-700'],
  'text-neutral-on-neutral-secondary': colorPrimitives['white-1000'],
  'text-neutral-secondary': colorPrimitives['gray-600'],
  'text-neutral-tertiary': colorPrimitives['gray-500'],
  'text-positive-default': colorPrimitives['green-800'],
  'text-positive-on-positive': colorPrimitives['white-1000'],
  'text-positive-on-positive-secondary': colorPrimitives['green-800'],
  'text-positive-on-positive-secondary-secondary': colorPrimitives['black-500'],
  'text-positive-secondary': colorPrimitives['green-700'],
  'text-warning-default': colorPrimitives['yellow-900'],
  'text-warning-on-warning': colorPrimitives['white-1000'],
  'text-warning-on-warning-secondary': colorPrimitives['yellow-900'],
  'text-warning-on-warning-secondary-secondary': colorPrimitives['black-500'],
  'text-warning-secondary': colorPrimitives['yellow-700'],
} as const;

const typographyPrimitives = {
  fontFamily: {
    sans: '"Lota Grotesque", "Source Sans 3", sans-serif',
    serif: '"Merriweather", serif',
    mono: '"IBM Plex Mono", monospace'
  },
  fontSize: {
    '050': '0.75rem',
    '100': '0.8125rem',
    '200': '0.875rem',
    '300': '1rem',
    '400': '1.125rem',
    '500': '1.25rem',
    '600': '1.5rem',
    '700': '1.75rem',
    '800': '2rem',
    '900': '2.5rem',
    '1000': '3rem'
  },
  fontWeight: {
    light: 300,
    regular: 400,
    semibold: 600,
    bold: 700
  },
  lineHeight: {
    heading: {
      '100': '1.1',
      '200': '1.2',
      '300': '1.3'
    },
    body: {
      '100': '1.4',
      '200': '1.5',
      '300': '1.6'
    }
  },
  letterSpacing: {
    tight: '-0.01em',
    normal: '0em',
    wide: '0.01em'
  }
} as const;

const typographySemantic = {
  heading: {
    xs: {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['300'],
      fontWeight: typographyPrimitives.fontWeight.semibold,
      lineHeight: typographyPrimitives.lineHeight.heading['300'],
      letterSpacing: typographyPrimitives.letterSpacing.normal
    },
    sm: {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['400'],
      fontWeight: typographyPrimitives.fontWeight.semibold,
      lineHeight: typographyPrimitives.lineHeight.heading['300'],
      letterSpacing: typographyPrimitives.letterSpacing.normal
    },
    md: {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['500'],
      fontWeight: typographyPrimitives.fontWeight.semibold,
      lineHeight: typographyPrimitives.lineHeight.heading['200'],
      letterSpacing: typographyPrimitives.letterSpacing.tight
    },
    lg: {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['600'],
      fontWeight: typographyPrimitives.fontWeight.bold,
      lineHeight: typographyPrimitives.lineHeight.heading['200'],
      letterSpacing: typographyPrimitives.letterSpacing.tight
    },
    xl: {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['700'],
      fontWeight: typographyPrimitives.fontWeight.bold,
      lineHeight: typographyPrimitives.lineHeight.heading['200'],
      letterSpacing: typographyPrimitives.letterSpacing.tight
    },
    '2xl': {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['800'],
      fontWeight: typographyPrimitives.fontWeight.bold,
      lineHeight: typographyPrimitives.lineHeight.heading['100'],
      letterSpacing: typographyPrimitives.letterSpacing.tight
    },
    '3xl': {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['900'],
      fontWeight: typographyPrimitives.fontWeight.bold,
      lineHeight: typographyPrimitives.lineHeight.heading['100'],
      letterSpacing: typographyPrimitives.letterSpacing.tight
    }
  },
  body: {
    xs: {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['100'],
      fontWeight: typographyPrimitives.fontWeight.regular,
      lineHeight: typographyPrimitives.lineHeight.body['300'],
      letterSpacing: typographyPrimitives.letterSpacing.normal
    },
    sm: {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['200'],
      fontWeight: typographyPrimitives.fontWeight.regular,
      lineHeight: typographyPrimitives.lineHeight.body['300'],
      letterSpacing: typographyPrimitives.letterSpacing.normal
    },
    md: {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['300'],
      fontWeight: typographyPrimitives.fontWeight.regular,
      lineHeight: typographyPrimitives.lineHeight.body['200'],
      letterSpacing: typographyPrimitives.letterSpacing.normal
    },
    lg: {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['400'],
      fontWeight: typographyPrimitives.fontWeight.regular,
      lineHeight: typographyPrimitives.lineHeight.body['200'],
      letterSpacing: typographyPrimitives.letterSpacing.normal
    },
    xl: {
      fontFamily: typographyPrimitives.fontFamily.sans,
      fontSize: typographyPrimitives.fontSize['500'],
      fontWeight: typographyPrimitives.fontWeight.semibold,
      lineHeight: typographyPrimitives.lineHeight.body['100'],
      letterSpacing: typographyPrimitives.letterSpacing.normal
    }
  }
} as const;

const spacingPrimitives = {
  '000': '0rem',
  '050': '0.125rem',
  '100': '0.25rem',
  '150': '0.375rem',
  '200': '0.5rem',
  '300': '0.75rem',
  '400': '1rem',
  '500': '1.25rem',
  '600': '1.5rem',
  '800': '2rem',
  '1000': '2.5rem',
  '1200': '3rem',
  '1600': '4rem',
  '2000': '5rem',
  '2400': '6rem',
  '3200': '8rem'
} as const;

const spacingSemantic = {
  xxs: spacingPrimitives['050'],
  xs: spacingPrimitives['100'],
  sm: spacingPrimitives['200'],
  md: spacingPrimitives['400'],
  lg: spacingPrimitives['600'],
  xl: spacingPrimitives['800'],
  '2xl': spacingPrimitives['1200'],
  '3xl': spacingPrimitives['1600'],
  '4xl': spacingPrimitives['2400'],
  '5xl': spacingPrimitives['3200']
} as const;

const layoutPrimitives = {
  breakpoint: {
    xs: '20rem',
    sm: '30rem',
    md: '48rem',
    lg: '64rem',
    xl: '80rem',
    '2xl': '96rem'
  },
  containerMaxWidth: {
    narrow: '42rem',
    base: '64rem',
    wide: '72rem',
    full: '90rem'
  },
  gutter: {
    mobile: spacingPrimitives['400'],
    tablet: spacingPrimitives['600'],
    desktop: spacingPrimitives['800']
  },
  columns: {
    mobile: 4,
    tablet: 8,
    desktop: 12
  }
} as const;

const layoutSemantic = {
  page: {
    maxWidth: layoutPrimitives.containerMaxWidth.full,
    gutterX: layoutPrimitives.gutter.mobile
  },
  content: {
    maxWidth: layoutPrimitives.containerMaxWidth.base,
    gutterX: layoutPrimitives.gutter.mobile
  },
  reading: {
    maxWidth: layoutPrimitives.containerMaxWidth.narrow
  },
  breakpoints: layoutPrimitives.breakpoint
} as const;

const radiusPrimitives = {
  '000': '0',
  '050': '0.125rem',
  '100': '0.25rem',
  '150': '0.375rem',
  '200': '0.5rem',
  '300': '0.75rem',
  full: '100vmax'
} as const;

const radiusSemantic = {
  control: radiusPrimitives['200'],
  card: radiusPrimitives['200'],
  container: radiusPrimitives['300'],
  pill: radiusPrimitives.full
} as const;

const borderWidthPrimitives = {
  none: '0',
  hairline: '0.5px',
  thin: '1px',
  medium: '2px',
  thick: '4px'
} as const;

const borderWidthSemantic = {
  subtle: borderWidthPrimitives.thin,
  interactive: borderWidthPrimitives.medium,
  strong: borderWidthPrimitives.thick
} as const;

export const tokens = {
  color: {
    primitives: colorPrimitives,
    semantic: colorSemantic
  },
  spacing: {
    primitives: spacingPrimitives,
    semantic: spacingSemantic,
    xs: spacingSemantic.xs,
    sm: spacingSemantic.sm,
    md: spacingSemantic.md,
    lg: spacingSemantic.lg,
    xl: spacingSemantic.xl,
    xxl: spacingSemantic['2xl']
  },
  typography: {
    primitives: typographyPrimitives,
    semantic: typographySemantic,
    body: typographySemantic.body.md,
    headingLg: typographySemantic.heading.lg
  },
  layout: {
    primitives: layoutPrimitives,
    semantic: layoutSemantic
  },
  radius: {
    primitives: radiusPrimitives,
    semantic: radiusSemantic,
    sm: radiusPrimitives['100'],
    md: radiusPrimitives['200'],
    lg: radiusPrimitives['300'],
    pill: radiusSemantic.pill
  },
  border: {
    widthPrimitives: borderWidthPrimitives,
    widthSemantic: borderWidthSemantic
  },
  shadow: {
    low: '0 1px 2px rgb(21 32 26 / 0.08)',
    medium: '0 4px 12px rgb(21 32 26 / 0.12)'
  },
  motion: {
    fast: '120ms ease-out',
    normal: '220ms ease',
    slow: '320ms ease-in-out'
  }
} as const;

export type DesignTokens = typeof tokens;
