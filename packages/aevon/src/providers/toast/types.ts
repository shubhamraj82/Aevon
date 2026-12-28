export type ToastVariant = "success" | "error" | "info";

export type ToastOptions = {
    message: string;
    variant?: ToastVariant;
    duration?: number;
};

export const DEFAULT_DURATION = 3000; // Default duration for toast messages in milliseconds