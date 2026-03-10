"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  error?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#3A2A20]/20 bg-white/80 p-4 shadow-sm transition-colors has-[:checked]:border-[#E6C7A3] has-[:checked]:ring-2 has-[:checked]:ring-[#E6C7A3]/30">
          <input
            ref={ref}
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 rounded border-[#3A2A20]/30 text-[#E6C7A3] focus:ring-[#E6C7A3]"
            {...props}
          />
          <span className="text-sm text-[#3A2A20]">{label}</span>
        </label>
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

Checkbox.displayName = "Checkbox";

export default Checkbox;
