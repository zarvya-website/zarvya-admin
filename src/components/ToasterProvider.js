"use client";

import { Toaster } from "sonner";

const ToasterProvider = () => {
    return (
        <Toaster position="top-right" richColors duration={3000} />
    );
};

export default ToasterProvider;