"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { RiCloseLine } from "react-icons/ri";
import type { ReactNode } from "react";

interface ModalXProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  showClose?: boolean;
}

export default function ModalX({
  open,
  onOpenChange,
  title,
  description,
  children,
  className = "",
  showClose = true,
}: ModalXProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]" />

        <Dialog.Content
          className={`fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-6 shadow-xl outline-none ${className}`}
        >
          {(title || description || showClose) && (
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="space-y-1">
                {title && (
                  <Dialog.Title className="text-lg font-semibold text-gray-900">
                    {title}
                  </Dialog.Title>
                )}

                {description && (
                  <Dialog.Description className="text-sm text-gray-500">
                    {description}
                  </Dialog.Description>
                )}
              </div>

              {showClose && (
                <Dialog.Close
                  aria-label="Close modal"
                  className="rounded-md p-1 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                >
                  <RiCloseLine className="h-5 w-5" />
                </Dialog.Close>
              )}
            </div>
          )}

          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
