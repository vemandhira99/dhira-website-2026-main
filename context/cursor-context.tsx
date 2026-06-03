"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type CursorType = "default" | "magnetic" | "text" | "none";

interface CursorContextType {
    cursorType: CursorType;
    setCursorType: (type: CursorType) => void;
    magneticElement: HTMLElement | null;
    setMagneticElement: (el: HTMLElement | null) => void;
}

const CursorContext = createContext<CursorContextType | undefined>(undefined);

export function CursorProvider({ children }: { children: React.ReactNode }) {
    const [cursorType, setCursorType] = useState<CursorType>("default");
    const [magneticElement, setMagneticElement] = useState<HTMLElement | null>(null);

    return (
        <CursorContext.Provider value={{ cursorType, setCursorType, magneticElement, setMagneticElement }}>
            {children}
        </CursorContext.Provider>
    );
}

export function useCursor() {
    const context = useContext(CursorContext);
    if (!context) {
        throw new Error("useCursor must be used within a CursorProvider");
    }
    return context;
}
