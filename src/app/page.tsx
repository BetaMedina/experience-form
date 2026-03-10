"use client";

import { motion } from "framer-motion";
import PiercingWizard from "@/components/PiercingWizard";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background gradient — warm nude/sand with soft gold */}
      <div
        className="fixed inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% -10%, rgba(230, 199, 163, 0.35), transparent),
            radial-gradient(ellipse 60% 40% at 100% 60%, rgba(198, 156, 119, 0.25), transparent),
            linear-gradient(180deg, #f5efe6 0%, #e8dfd4 40%, #d4c4b0 100%)
          `,
        }}
      />

      <header className="pt-safe px-4 pt-8 pb-4">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-2xl font-semibold tracking-tight text-[#111111]">
            PERFURE
          </h1>
          <p className="mt-0.5 text-sm font-medium tracking-[0.2em] text-[#3A2A20]/80 uppercase">
            Piercing Corporal
          </p>
        </motion.div>
      </header>

      <main className="pt-safe">
        <PiercingWizard />
      </main>

      <footer className="pb-safe mt-auto py-6 text-center text-xs text-[#3A2A20]/60">
        Ao enviar, você concorda com nossa política de privacidade e termos.
      </footer>
    </div>
  );
}
