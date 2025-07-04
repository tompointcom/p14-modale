import React from 'react';
import styles from './ConfirmationModal.module.css';

export interface ConfirmationModalProps {
  isOpen: boolean;
  title?: string;
  message?: string;
  onClose: () => void;
  confirmText?: string;
  className?: string;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  title = "Success!",
  message = "Action completed successfully.",
  onClose,
  confirmText = "OK",
  className
}) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={`${styles.modal} ${className || ''}`}>
        <div className={styles.modalContent}>
          <h2>{title}</h2>
          <p>{message}</p>
          <button onClick={onClose} className={styles.modalButton}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;