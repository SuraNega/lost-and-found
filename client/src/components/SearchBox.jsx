import { Input, InputClear, InputGroup } from '@ui-sdk/react/input';
import { MagnifyingGlass, X } from '@phosphor-icons/react';
import { buttonProps } from './Button.jsx';
import './search-box.css';

export default function SearchBox({
  label,
  value,
  onChange,
  className = '',
  clearLabel = 'Clear search',
}) {
  return (
    <InputGroup className={'search-box ' + className} data-filled={value ? '' : undefined}>
      <MagnifyingGlass className="search-symbol" size={18} aria-hidden="true" />
      <Input
        type="search"
        value={value}
        onValueChange={onChange}
        aria-label={label}
        placeholder={label}
        autoComplete="off"
      />
      {value && (
        <InputClear
          {...buttonProps({
            variant: 'ghost',
            size: 'sm',
            iconOnly: true,
            className: 'spi:justify-end spi:pe-2',
          })}
          aria-label={clearLabel}
        >
          <X size={16} aria-hidden="true" />
        </InputClear>
      )}
    </InputGroup>
  );
}
