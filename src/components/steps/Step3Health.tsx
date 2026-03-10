"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { PiercingFormValues } from "@/lib/form-schema";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import { Heart } from "lucide-react";

const SENSITIVITY_OPTIONS = [
  { value: "", label: "Selecione" },
  { value: "none", label: "Nenhuma" },
  { value: "mild", label: "Leve" },
  { value: "moderate", label: "Moderada" },
  { value: "sensitive", label: "Sensível" },
] as const;

const PREGNANCY_OPTIONS = [
  { value: "", label: "Prefiro não informar / N/A" },
  { value: "no", label: "Não" },
  { value: "yes", label: "Sim" },
] as const;

export default function Step3Health({
  register,
  errors,
}: {
  register: UseFormRegister<PiercingFormValues>;
  errors: FieldErrors<PiercingFormValues>;
}) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-[#3A2A20]">
        <Heart size={20} className="text-[#E6C7A3]" />
        <span className="text-sm font-medium">Saúde e segurança</span>
      </div>
      <Input
        label="Alergias"
        placeholder="Liste alergias ou deixe em branco se não houver"
        {...register("allergies")}
        error={errors.allergies?.message}
      />
      <Select
        label="Sensibilidade da pele"
        options={SENSITIVITY_OPTIONS}
        {...register("skinSensitivity")}
        error={errors.skinSensitivity?.message}
      />
      <Textarea
        label="Medicamentos em uso"
        placeholder="Medicamentos que possam afetar a cicatrização"
        {...register("medications")}
        error={errors.medications?.message}
      />
      <Select
        label="Gravidez (opcional)"
        options={PREGNANCY_OPTIONS}
        {...register("pregnancy")}
      />
    </div>
  );
}
