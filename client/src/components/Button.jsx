import { Button as SDKButton } from '@ui-sdk/react/button';
import './button.css';

export function buttonProps({
  variant = 'primary',
  size = 'md',
  iconOnly = false,
  className = '',
} = {}) {
  return {
    className: ['ui-button', className].filter(Boolean).join(' '),
    'data-variant': variant,
    'data-size': size,
    'data-icon-only': iconOnly ? '' : undefined,
  };
}

export function Button({ variant, size, iconOnly, className, ...props }) {
  return <SDKButton {...buttonProps({ variant, size, iconOnly, className })} {...props} />;
}
