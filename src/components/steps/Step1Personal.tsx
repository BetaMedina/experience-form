"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { PiercingFormValues } from "@/lib/form-schema";
import Input from "@/components/ui/Input";
import Checkbox from "@/components/ui/Checkbox";
import { User, Phone, Mail } from "lucide-react";

export default function Step1Personal({
  register,
  errors,
}: {
  register: UseFormRegister<PiercingFormValues>;
  errors: FieldErrors<PiercingFormValues>;
}) {
  return (
    <div className="space-y-5">
      <Input
        label="Nome completo"
        placeholder="Seu nome completo"
        {...register("fullName")}
        error={errors.fullName?.message}
        icon={<User size={20} />}
      />
      <Input
        label="Telefone"
        type="tel"
        placeholder="(00) 00000-0000"
        {...register("phone")}
        error={errors.phone?.message}
        icon={<Phone size={20} />}
      />
      <Input
        label="E-mail"
        type="email"
        placeholder="seu@email.com"
        {...register("email")}
        error={errors.email?.message}
        icon={<Mail size={20} />}
      />
      <Checkbox
        label="Confirmo que tenho 18 anos ou mais"
        {...register("ageConfirm")}
        error={errors.ageConfirm?.message}
      />
    </div>
  );
}
