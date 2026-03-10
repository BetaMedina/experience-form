"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        <label className="mb-1.5 block text-sm font-medium text-[#3A2A20]">
          {label}
        </label>
        <div className="relative">
          {icon && (
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#3A2A20]/60">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`w-full rounded-2xl border border-[#3A2A20]/20 bg-white/80 py-4 text-[#111111] shadow-sm transition-colors placeholder:text-[#3A2A20]/50 focus:border-[#E6C7A3] focus:outline-none focus:ring-2 focus:ring-[#E6C7A3]/30 ${
              icon ? "pl-12 pr-4" : "px-4"
            } ${error ? "border-red-400 focus:border-red-400 focus:ring-red-400/30" : ""} ${className}`}
            {...props}
          />
        </div>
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

Input.displayName = "Input";

export default Input;
