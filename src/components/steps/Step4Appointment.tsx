"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { PiercingFormValues } from "@/lib/form-schema";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { TIME_SLOTS } from "@/lib/constants";

export default function Step4Appointment({
  register,
  errors,
}: {
  register: UseFormRegister<PiercingFormValues>;
  errors: FieldErrors<PiercingFormValues>;
}) {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <div className="space-y-5">
      <Input
        label="Data do procedimento"
        type="date"
        min={today}
        {...register("preferredDate")}
        error={errors.preferredDate?.message}
      />
      <Select
        label="Horário do procedimento"
        options={TIME_SLOTS}
        {...register("preferredTime")}
        error={errors.preferredTime?.message}
      />
      <Textarea
        label="Observações adicionais"
        placeholder="Pedidos especiais ou dúvidas"
        {...register("notes")}
        error={errors.notes?.message}
      />
    </div>
  );
}
