import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'>,
    PropsWithChildren {
  type?: 'button' | 'submit' | 'reset';
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantClassMap: Record<ButtonVariant, string> = {
  primary: 'button--primary',
  secondary: 'button--secondary',
  ghost: 'button--ghost'
};

const sizeClassMap: Record<ButtonSize, string> = {
  sm: 'button--sm',
  md: 'button--md',
  lg: 'button--lg'
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  fullWidth = false,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = ['button', variantClassMap[variant], sizeClassMap[size], fullWidth ? 'button--full' : '']
    .filter(Boolean)
    .concat(className ?? [])
    .join(' ');

  return (
    <button className={classes} type={type} {...rest}>
      {children}
    </button>
  );
}
