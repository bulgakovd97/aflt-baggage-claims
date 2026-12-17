import type { ComponentProps, ReactNode } from 'react';
import clsx from 'clsx';

import styles from './button.module.css';

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary';
};

export const Button = ({
  variant = 'secondary',
  type = 'button',
  className,
  ...props
}: ButtonProps): ReactNode => {
  return (
    <button
      type={type}
      data-variant={variant}
      className={clsx(styles.button, className)}
      {...props}
    />
  );
};
