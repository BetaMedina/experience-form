"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { PiercingFormValues } from "@/lib/form-schema";
import Select from "@/components/ui/Select";
import {
  PIERCING_OPTIONS,
  JEWELRY_MATERIALS,
  BODY_AREAS,
} from "@/lib/constants";
import { Sparkles } from "lucide-react";

export default function Step2Piercing({
  register,
  errors,
}: {
  register: UseFormRegister<PiercingFormValues>;
  errors: FieldErrors<PiercingFormValues>;
}) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-[#3A2A20]">
        <Sparkles size={20} className="text-[#E6C7A3]" />
        <span className="text-sm font-medium">Detalhes do piercing</span>
      </div>
      <Select
        label="Qual piercing você deseja?"
        options={PIERCING_OPTIONS}
        {...register("piercingType")}
        error={errors.piercingType?.message}
      />
      <div>
        <label className="mb-1.5 block text-sm font-medium text-[#3A2A20]">
          Primeira vez fazendo piercing?
        </label>
        <div className="flex gap-3">
          <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#3A2A20]/20 bg-white/80 py-4 shadow-sm has-[:checked]:border-[#E6C7A3] has-[:checked]:ring-2 has-[:checked]:ring-[#E6C7A3]/30">
            <input
              type="radio"
              value="yes"
              {...register("firstTime")}
              className="h-4 w-4 border-[#3A2A20]/30 text-[#E6C7A3] focus:ring-[#E6C7A3]"
            />
            <span className="text-sm text-[#3A2A20]">Sim</span>
          </label>
          <label className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#3A2A20]/20 bg-white/80 py-4 shadow-sm has-[:checked]:border-[#E6C7A3] has-[:checked]:ring-2 has-[:checked]:ring-[#E6C7A3]/30">
            <input
              type="radio"
              value="no"
              {...register("firstTime")}
              className="h-4 w-4 border-[#3A2A20]/30 text-[#E6C7A3] focus:ring-[#E6C7A3]"
            />
            <span className="text-sm text-[#3A2A20]">Não</span>
          </label>
        </div>
        {errors.firstTime?.message && (
          <p className="mt-1.5 text-sm text-red-500">{errors.firstTime.message}</p>
        )}
      </div>
      <Select
        label="Material da joia preferido"
        options={JEWELRY_MATERIALS}
        {...register("jewelryMaterial")}
        error={errors.jewelryMaterial?.message}
      />
      <Select
        label="Área do corpo"
        options={BODY_AREAS}
        {...register("bodyArea")}
        error={errors.bodyArea?.message}
      />
    </div>
  );
}
