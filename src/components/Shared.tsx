import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

export function Heading({ children }: { children: ReactNode }) {
  return (
    <h2>
      <svg aria-hidden="true" viewBox="0 0 40 40">
        {[0, 30, 60, 90, 120, 150].map((angle) => (
          <path
            key={angle}
            d="M20 1v38"
            transform={`rotate(${angle} 20 20)`}
            stroke="currentColor"
            strokeWidth="5.5"
          />
        ))}
      </svg>
      {children}
    </h2>
  )
}

interface DialogProps {
  className: string
  onClose: () => void
  children: ReactNode
}

export function Dialog({ className, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      className={className}
      aria-labelledby="dialog-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <div className="dialog-body">
        <button className="circle close" aria-label="Close" onClick={onClose}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}
