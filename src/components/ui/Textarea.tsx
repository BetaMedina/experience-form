"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        <label className="mb-1.5 block text-sm font-medium text-[#3A2A20]">
          {label}
        </label>
        <textarea
          ref={ref}
          className={`min-h-[100px] w-full resize-y rounded-2xl border border-[#3A2A20]/20 bg-white/80 px-4 py-4 text-[#111111] shadow-sm transition-colors placeholder:text-[#3A2A20]/50 focus:border-[#E6C7A3] focus:outline-none focus:ring-2 focus:ring-[#E6C7A3]/30 ${
            error ? "border-red-400" : ""
          } ${className}`}
          {...props}
        />
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-1.5 text-sm text-red-500"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export default Textarea;
