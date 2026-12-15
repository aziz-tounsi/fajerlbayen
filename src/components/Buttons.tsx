import React from 'react';
import { ArrowRight, ArrowUpRight, ArrowLeft } from 'lucide-react';

interface SplitButtonProps {
  label: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'grey' | 'navy';
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

export const SplitButton: React.FC<SplitButtonProps> = ({
  label,
  icon,
  variant = 'default',
  onClick,
  className = '',
  ariaLabel,
}) => {
  const variantClass =
    variant === 'navy' ? '-navy' : variant === 'grey' ? '-grey' : '-default';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || label}
      className={`c-button-split ${variantClass} ${className}`}
    >
      <span className="c-button-split_label">{label}</span>
      {icon && <span className="c-button-split_icon">{icon}</span>}
    </button>
  );
};

interface PillButtonProps {
  label?: string;
  variant?: 'default' | 'grey' | 'navy';
  size?: 'small' | 'default' | 'large';
  iconType?: 'arrow-right' | 'arrow-left' | 'external' | 'custom';
  customIcon?: React.ReactNode;
  iconOnly?: boolean;
  onClick?: () => void;
  href?: string;
  target?: string;
  className?: string;
  ariaLabel?: string;
}

export const PillButton: React.FC<PillButtonProps> = ({
  label,
  variant = 'default',
  size = 'large',
  iconType = 'arrow-right',
  customIcon,
  iconOnly = false,
  onClick,
  href,
  target,
  className = '',
  ariaLabel,
}) => {
  const variantClass =
    variant === 'grey' ? '-grey' : variant === 'navy' ? '-navy' : '';
  const sizeClass =
    size === 'small' ? '-small' : size === 'large' ? '-large' : '';

  const renderIcon = () => {
    if (customIcon) return customIcon;
    if (iconType === 'external') return <ArrowUpRight className="w-4 h-4" strokeWidth={2} />;
    if (iconType === 'arrow-left') return <ArrowLeft className="w-4 h-4" strokeWidth={2} />;
    return <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={2} />;
  };

  const inner = (
    <span className="c-button_inner">
      {!iconOnly && label && <span className="c-button_label">{label}</span>}
      {iconOnly && label && <span className="sr-only">{label}</span>}
      <span className="c-button_icon -default">{renderIcon()}</span>
      {!iconOnly && <span className="c-button_icon -hover">{renderIcon()}</span>}
    </span>
  );

  const classes = `c-button ${variantClass} ${sizeClass} ${
    iconOnly ? '-icon' : '-with-icon'
  } ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        className={classes}
        aria-label={ariaLabel || label}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel || label}
    >
      {inner}
    </button>
  );
};
