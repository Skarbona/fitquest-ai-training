import { Button as MuiButton, ButtonProps as MuiButtonProps } from '@mui/material';
import styles from './Button.module.css';

interface ButtonOldProps extends MuiButtonProps {
}

export function ButtonOld({ children, className, ...props }: ButtonOldProps) {
  return (
    <MuiButton className={`${styles.button} ${className || ''}`} {...props}>
      {children}
    </MuiButton>
  );
}

