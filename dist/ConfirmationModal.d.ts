import React from 'react';
export interface ConfirmationModalProps {
    isOpen: boolean;
    title?: string;
    message?: string;
    onClose: () => void;
    confirmText?: string;
    className?: string;
}
export declare const ConfirmationModal: React.FC<ConfirmationModalProps>;
export default ConfirmationModal;
