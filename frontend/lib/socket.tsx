"use client";
import { createContext, useContext, useCallback, useRef, ReactNode } from "react";

type SocketContextType = {
  socket: null;
  isConnected: boolean;
  transport: string;
  joinDeal: (code: string) => void;
  leaveDeal: (code: string) => void;
  emit: (event: string, ...args: any[]) => void;
  on: (event: string, callback: (...args: any[]) => void) => () => void;
};

const SocketContext = createContext<SocketContextType>({
  socket: null,
  isConnected: true,
  transport: "local-mock",
  joinDeal: () => {},
  leaveDeal: () => {},
  emit: () => {},
  on: () => () => {},
});

export function SocketProvider({ children }: { children: ReactNode }) {
  const listenersRef = useRef<Map<string, Set<(...args: any[]) => void>>>(new Map());

  const joinDeal = useCallback((_code: string) => {}, []);
  const leaveDeal = useCallback((_code: string) => {}, []);

  const emit = useCallback((event: string, ...args: any[]) => {
    const handlers = listenersRef.current.get(event);
    if (handlers) {
      handlers.forEach((cb) => cb(...args));
    }
  }, []);

  const on = useCallback((event: string, callback: (...args: any[]) => void) => {
    if (!listenersRef.current.has(event)) {
      listenersRef.current.set(event, new Set());
    }
    listenersRef.current.get(event)!.add(callback);
    return () => {
      listenersRef.current.get(event)?.delete(callback);
    };
  }, []);

  return (
    <SocketContext.Provider
      value={{
        socket: null,
        isConnected: true,
        transport: "local-mock",
        joinDeal,
        leaveDeal,
        emit,
        on,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  return useContext(SocketContext);
}
