import React from 'react';
import { Modal } from '../../../components/ui';

export default function ProofLightboxModal({ imageUrl, onClose }) {
  return (
    <Modal
      isOpen={Boolean(imageUrl)}
      onClose={onClose}
      title="UPI Payment Proof Screenshot"
      maxWidth="max-w-lg"
    >
      <div className="bg-surface-muted rounded-xl overflow-hidden flex items-center justify-center max-h-[70vh]">
        <img
          src={imageUrl}
          alt="Payment Proof"
          className="w-full h-auto object-contain max-h-[68vh]"
        />
      </div>
    </Modal>
  );
}
