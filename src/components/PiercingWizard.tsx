"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  piercingFormSchema,
  stepSchemas,
  TOTAL_STEPS,
  type PiercingFormValues,
} from "@/lib/form-schema";
import { STEP_TITLES } from "@/lib/constants";
import Step1Personal from "@/components/steps/Step1Personal";
import Step2Piercing from "@/components/steps/Step2Piercing";
import Step3Health from "@/components/steps/Step3Health";
import Step4Appointment from "@/components/steps/Step4Appointment";
import Step5Consent from "@/components/steps/Step5Consent";
import { ChevronLeft, ChevronRight, Loader2, CheckCircle2 } from "lucide-react";

const STEPS = [
  Step1Personal,
  Step2Piercing,
  Step3Health,
  Step4Appointment,
  Step5Consent,
] as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 24 : -24,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 24 : -24,
    opacity: 0,
  }),
};

export default function PiercingWizard() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const form = useForm<PiercingFormValues>({
    resolver: zodResolver(piercingFormSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      ageConfirm: false,
      piercingType: "",
      firstTime: "yes",
      jewelryMaterial: "",
      bodyArea: "",
      allergies: "",
      skinSensitivity: "",
      medications: "",
      pregnancy: "",
      preferredDate: "",
      preferredTime: "",
      location: "",
      notes: "",
      termsAgree: false,
      hygieneConfirm: false,
    },
    mode: "onTouched",
  });

  const isLastStep = step === TOTAL_STEPS - 1;
  const termsAgree = form.watch("termsAgree");
  const hygieneConfirm = form.watch("hygieneConfirm");
  const canSubmit = isLastStep && termsAgree && hygieneConfirm && !isSubmitting;
  const goNext = async () => {
    const fields = Object.keys(stepSchemas[step as keyof typeof stepSchemas]) as (keyof PiercingFormValues)[];
    const valid = await form.trigger(fields);
    if (!valid) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const onSubmit = async (data: PiercingFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");
    try {
      const payload = {
        Timestamp: new Date().toISOString(),
        Name: data.fullName,
        Phone: data.phone,
        Email: data.email,
        "Piercing Type": data.piercingType,
        "First Time": data.firstTime,
        Material: data.jewelryMaterial,
        "Body Area": data.bodyArea,
        Allergies: data.allergies || "",
        Sensitivity: data.skinSensitivity || "",
        Medications: data.medications || "",
        Pregnancy: data.pregnancy || "",
        "Preferred Date": data.preferredDate,
        "Preferred Time": data.preferredTime,
        Location: data.location,
        Notes: data.notes || "",
        Consent: "Yes",
      };

      const url = "/api/submit";
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Submit failed");
      }
      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-12 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="mb-6 rounded-full bg-[#E6C7A3]/30 p-4"
        >
          <CheckCircle2 className="h-14 w-14 text-[#3A2A20]" />
        </motion.div>
        <h2 className="text-2xl font-semibold text-[#111111]">
          Preenchimento realizado com sucesso
        </h2>
        <p className="mt-2 max-w-sm text-[#3A2A20]">
          Obrigado por preencher o formulário. Logo lhe chamaremos para começarmos o seu procedimento.
        </p>
      </motion.div>
    );
  }

  const CurrentStepComponent = STEPS[step];

  return (
    <div className="mx-auto w-full max-w-lg px-4 pb-32 pt-6 pb-safe-lg">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex h-1.5 w-full gap-1 overflow-hidden rounded-full bg-[#3A2A20]/20">
          <motion.div
            initial={false}
            animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="h-full rounded-full bg-[#E6C7A3]"
          />
        </div>
        <p className="mt-2 text-xs font-medium text-[#3A2A20]">
          Passo {step + 1} de {TOTAL_STEPS}
        </p>
      </div>

      <h2 className="mb-6 text-lg font-semibold text-[#111111]">
        {STEP_TITLES[step]}
      </h2>

      <form onSubmit={form.handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <CurrentStepComponent
              register={form.register}
              errors={form.formState.errors}
            />
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex gap-3">
          {step > 0 ? (
            <motion.button
              type="button"
              onClick={goBack}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-[#3A2A20]/30 bg-white/80 py-4 font-medium text-[#3A2A20] shadow-sm"
            >
              <ChevronLeft size={20} />
              Voltar
            </motion.button>
          ) : null}
          {step < TOTAL_STEPS - 1 ? (
            <motion.button
              type="button"
              onClick={goNext}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#3A2A20] py-4 font-medium text-[#E6C7A3] shadow-md"
            >
              Próximo
              <ChevronRight size={20} />
            </motion.button>
          ) : (
            <motion.button
              type="submit"
              disabled={!canSubmit}
              whileHover={{ scale: canSubmit ? 1.02 : 1 }}
              whileTap={{ scale: canSubmit ? 0.98 : 1 }}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#3A2A20] py-4 font-medium text-[#E6C7A3] shadow-md disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Enviando...
                </>
              ) : (
                "Enviar"
              )}
            </motion.button>
          )}
        </div>

        {isLastStep && !canSubmit && !isSubmitting && (
          <p className="mt-3 text-center text-xs text-[#3A2A20]/70">
            Marque as duas opções acima para habilitar o envio.
          </p>
        )}

        {submitStatus === "error" && (
          <p className="mt-4 text-center text-sm text-red-500">
            Algo deu errado. Tente novamente ou entre em contato com o estúdio.
          </p>
        )}
      </form>
    </div>
  );
}
