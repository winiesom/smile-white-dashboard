// components/MuiSnackbar.tsx
'use client';
import { Snackbar, Alert } from '@mui/material';
import { useState, useEffect } from 'react';

interface MuiSnackbarProps {
  message: string;
  type: 'success' | 'error';
  open: boolean;
  autoHideDuration?: number;
  onClose: () => void;
}

export const MuiSnackbar = ({
  message,
  type,
  open,
  autoHideDuration = 3000,
  onClose,
}: MuiSnackbarProps) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={autoHideDuration}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      <Alert onClose={onClose} severity={type} variant="filled" sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  );
};
