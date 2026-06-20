import React from 'react';

// Color configuration object
const COLORS = {
  blue: {
    50: 'blue-50',
    100: 'blue-100', 
    500: 'blue-500',
    600: 'blue-600',
    700: 'blue-700',
    800: 'blue-800',
    900: 'blue-900'
  },
  red: {
    50: 'red-50',
    100: 'red-100',
    500: 'red-500', 
    600: 'red-600',
    700: 'red-700',
    800: 'red-800',
    900: 'red-900'
  },
  green: {
    50: 'green-50',
    100: 'green-100',
    500: 'green-500',
    600: 'green-600', 
    700: 'green-700',
    800: 'green-800',
    900: 'green-900'
  },
  yellow: {
    50: 'yellow-50',
    100: 'yellow-100',
    500: 'yellow-500',
    600: 'yellow-600',
    700: 'yellow-700',
    800: 'yellow-800',
    900: 'yellow-900'
  },
  purple: {
    50: 'purple-50', 
    100: 'purple-100',
    500: 'purple-500',
    600: 'purple-600',
    700: 'purple-700',
    800: 'purple-800',
    900: 'purple-900'
  },
  orange: {
    50: 'orange-50',
    100: 'orange-100',
    500: 'orange-500',
    600: 'orange-600',
    700: 'orange-700',
    800: 'orange-800',
    900: 'orange-900'
  },
  pink: {
    50: 'pink-50',
    100: 'pink-100', 
    500: 'pink-500',
    600: 'pink-600',
    700: 'pink-700',
    800: 'pink-800',
    900: 'pink-900'
  },
  indigo: {
    50: 'indigo-50',
    100: 'indigo-100',
    500: 'indigo-500',
    600: 'indigo-600',
    700: 'indigo-700',
    800: 'indigo-800',
    900: 'indigo-900'
  },
  teal: {
    50: 'teal-50',
    100: 'teal-100',
    500: 'teal-500',
    600: 'teal-600',
    700: 'teal-700',
    800: 'teal-800',
    900: 'teal-900'
  },
  gray: {
    50: 'gray-50',
    100: 'gray-100',
    500: 'gray-500',
    600: 'gray-600',
    700: 'gray-700',
    800: 'gray-800',
    900: 'gray-900'
  },
  white: {
    50: 'white',
    100: 'white',
    500: 'white',
    600: 'white',
    700: 'white',
    800: 'white',
    900: 'white'
  },
  black: {
    50: 'black',
    100: 'black',
    500: 'black',
    600: 'black',
    700: 'black',
    800: 'black',
    900: 'black'
  }
};

// Size configuration object
const SIZES = {
  xs: {
    padding: 'px-2 py-1',
    text: 'text-xs',
    height: 'h-7',
    minWidth: 'min-w-[3rem]'
  },
  sm: {
    padding: 'px-3 py-1.5', 
    text: 'text-sm',
    height: 'h-8',
    minWidth: 'min-w-[4rem]'
  },
  md: {
    padding: 'px-4 py-2',
    text: 'text-base',
    height: 'h-10',
    minWidth: 'min-w-[5rem]'
  },
  lg: {
    padding: 'px-6 py-3',
    text: 'text-lg',
    height: 'h-12',
    minWidth: 'min-w-[6rem]'
  },
  xl: {
    padding: 'px-8 py-4',
    text: 'text-xl',
    height: 'h-14',
    minWidth: 'min-w-[7rem]'
  }
};

// Variant configuration function
const getVariantClasses = (variant, color) => {
  const colorPalette = COLORS[color] || COLORS.blue;
  
  const variants = {
    primary: {
      base: `bg-${colorPalette[600]} text-white border border-transparent`,
      hover: `hover:bg-${colorPalette[700]} hover:shadow-lg hover:shadow-${colorPalette[600]}/25`,
      focus: `focus:ring-2 focus:ring-${colorPalette[500]} focus:ring-offset-2`,
      active: `active:bg-${colorPalette[800]}`,
      disabled: 'disabled:bg-gray-400 disabled:cursor-not-allowed'
    },
    secondary: {
      base: `bg-${colorPalette[50]} text-${colorPalette[700]} border border-${colorPalette[200]}`,
      hover: `hover:bg-${colorPalette[100]} hover:border-${colorPalette[300]}`,
      focus: `focus:ring-2 focus:ring-${colorPalette[500]} focus:ring-offset-2`,
      active: `active:bg-${colorPalette[200]}`,
      disabled: 'disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed'
    },
    outline: {
      base: `bg-transparent text-${colorPalette[600]} border-2 border-${colorPalette[500]}`,
      hover: `hover:bg-${colorPalette[500]} hover:text-white hover:border-${colorPalette[600]}`,
      focus: `focus:ring-2 focus:ring-${colorPalette[500]} focus:ring-offset-2`,
      active: `active:bg-${colorPalette[600]}`,
      disabled: 'disabled:border-gray-300 disabled:text-gray-400 disabled:cursor-not-allowed'
    },
    ghost: {
      base: `bg-transparent text-${colorPalette[600]} border border-transparent`,
      hover: `hover:bg-${colorPalette[50]} hover:border-${colorPalette[200]}`,
      focus: `focus:ring-2 focus:ring-${colorPalette[500]} focus:ring-offset-2`,
      active: `active:bg-${colorPalette[100]}`,
      disabled: 'disabled:text-gray-400 disabled:cursor-not-allowed'
    },
    danger: {
      base: `bg-red-600 text-white border border-transparent`,
      hover: `hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/25`,
      focus: `focus:ring-2 focus:ring-red-500 focus:ring-offset-2`,
      active: `active:bg-red-800`,
      disabled: 'disabled:bg-gray-400 disabled:cursor-not-allowed'
    },
    success: {
      base: `bg-green-600 text-white border border-transparent`,
      hover: `hover:bg-green-700 hover:shadow-lg hover:shadow-green-600/25`,
      focus: `focus:ring-2 focus:ring-green-500 focus:ring-offset-2`, 
      active: `active:bg-green-800`,
      disabled: 'disabled:bg-gray-400 disabled:cursor-not-allowed'
    }
  };
  
  return variants[variant] || variants.primary;
};

const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md', 
  color = 'blue',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'right',
  className = '',
  type = 'button',
  ...props
}) => {
  // Get size configuration
  const sizeConfig = SIZES[size] || SIZES.md;
  
  // Get variant configuration with color
  const variantConfig = getVariantClasses(variant, color);
  
  // Base styles that apply to all buttons
  const baseStyles = [
    'inline-flex',
    'items-center', 
    'justify-center',
    'gap-2',
    'font-medium',
    'rounded-lg',
    'transition-all',
    'duration-200',
    'ease-in-out',
    'transform',
    'hover:scale-105',
    'focus:outline-none',
    'select-none',
    sizeConfig.padding,
    sizeConfig.text,
    sizeConfig.height,
    sizeConfig.minWidth
  ];
  
  // Combine all variant styles
  const variantStyles = [
    variantConfig.base,
    !disabled && !loading && variantConfig.hover,
    !disabled && !loading && variantConfig.focus,
    !disabled && !loading && variantConfig.active,
    (disabled || loading) && variantConfig.disabled
  ].filter(Boolean);
  
  // Combine all classes
  const buttonClasses = [
    ...baseStyles,
    ...variantStyles,
    loading && 'cursor-wait',
    className // Custom className comes last to override defaults
  ].filter(Boolean).join(' ');
  
  // Handle click
  const handleClick = (e) => {
    if (disabled || loading) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };
  
  // Render loading spinner
  const LoadingSpinner = () => (
    <svg 
      className="animate-spin h-4 w-4" 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24"
    >
      <circle 
        className="opacity-25" 
        cx="12" 
        cy="12" 
        r="10" 
        stroke="currentColor" 
        strokeWidth="4"
      />
      <path 
        className="opacity-75" 
        fill="currentColor" 
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
  
  // Render icon with proper positioning
  const renderIcon = () => {
    if (loading) return <LoadingSpinner />;
    if (!icon) return null;
    
    return (
      <span className={`${iconPosition === 'left' ? 'order-first' : 'order-last'}`}>
        {typeof icon === 'string' ? (
          <span dangerouslySetInnerHTML={{ __html: icon }} />
        ) : (
          icon
        )}
      </span>
    );
  };
  
  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled || loading}
      className={buttonClasses}
      {...props}
    >
      {iconPosition === 'left' && renderIcon()}
      
      <span className={loading ? 'opacity-70' : ''}>
        {loading ? (
          typeof children === 'string' && children.toLowerCase().includes('submit') 
            ? 'Submitting...' 
            : 'Loading...'
        ) : (
          children
        )}
      </span>
      
      {iconPosition === 'right' && renderIcon()}
    </button>
  );
};

// Export configuration objects for external use
export { COLORS, SIZES, getVariantClasses };

// Pre-defined button components for common use cases  
export const PrimaryButton = (props) => <Button variant="primary" {...props} />;
export const SecondaryButton = (props) => <Button variant="secondary" {...props} />;
export const OutlineButton = (props) => <Button variant="outline" {...props} />;
export const GhostButton = (props) => <Button variant="ghost" {...props} />;
export const DangerButton = (props) => <Button variant="danger" {...props} />;
export const SuccessButton = (props) => <Button variant="success" {...props} />;
export const WhatsAppButton = (props) => <Button variant="primary" color="green" {...props} />;

// Export common icons as constants
export const Icons = {
  arrow: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  ),
  external: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  ),
  send: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  ),
  whatsapp: (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.306"/>
    </svg>
  ),
  close: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
};

export default Button;