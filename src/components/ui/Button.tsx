import React from 'react';

type ButtonVariant = 'fill' | 'ghost';

interface BaseProps {
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}

interface ButtonAsButton extends BaseProps {
  href?: undefined;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
  disabled?: boolean;
}

interface ButtonAsAnchor extends BaseProps {
  href: string;
  target?: React.AnchorHTMLAttributes<HTMLAnchorElement>['target'];
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  fill:  'bg-accent text-bg border-2 border-accent hover:opacity-90',
  ghost: 'bg-transparent text-text border-2 border-line-2 hover:border-accent hover:text-accent',
};

const base =
  'inline-flex items-center justify-center gap-2 font-mono text-sm tracking-[0.08em] px-5 py-2.5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2';

export function Button({ variant = 'fill', children, className = '', ...rest }: ButtonProps) {
  const classes = `${base} ${variantClasses[variant]} ${className}`;

  if ('href' in rest && rest.href !== undefined) {
    const { href, target, rel, onClick } = rest as ButtonAsAnchor;
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={classes}>
        {children}
      </a>
    );
  }

  const { onClick, type = 'button', disabled } = rest as ButtonAsButton;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
