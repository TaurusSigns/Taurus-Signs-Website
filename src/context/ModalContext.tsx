"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface ModalContextType {
  isQuoteModalOpen: boolean;
  isContactModalOpen: boolean;
  openQuoteModal: (service?: string) => void;
  closeQuoteModal: () => void;
  openContactModal: () => void;
  closeContactModal: () => void;
  selectedService: string;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openQuoteModal = (service: string = "") => {
    setSelectedService(service);
    setIsQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    setIsQuoteModalOpen(false);
  };

  const openContactModal = () => setIsContactModalOpen(true);
  const closeContactModal = () => setIsContactModalOpen(false);

  return (
    <ModalContext.Provider 
      value={{ 
        isQuoteModalOpen, 
        isContactModalOpen,
        openQuoteModal, 
        closeQuoteModal, 
        openContactModal,
        closeContactModal,
        selectedService 
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};
