import type { PropsWithChildren } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  className?: string;
}

export default function Modal({ open, onClose, title, className = '', children }: PropsWithChildren<ModalProps>) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className={"bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative " + className}>
        {title && <div className="text-lg font-bold mb-2">{title}</div>}
        <button onClick={onClose} className="absolute top-3 right-3 px-2 py-1 rounded bg-gray-100 text-gray-500 hover:bg-gray-200" aria-label="Kapat">×</button>
        {children}
      </div>
    </div>
  );
}
