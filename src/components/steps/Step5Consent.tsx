"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { PiercingFormValues } from "@/lib/form-schema";
import Checkbox from "@/components/ui/Checkbox";
import { ShieldCheck } from "lucide-react";

export default function Step5Consent({
  register,
  errors,
}: {
  register: UseFormRegister<PiercingFormValues>;
  errors: FieldErrors<PiercingFormValues>;
}) {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-[#3A2A20]">
        <ShieldCheck size={20} className="text-[#E6C7A3]" />
        <span className="text-sm font-medium">Confirmação final</span>
      </div>
      <Checkbox
        label={
          <>
            Li e concordo com os termos de uso e instruções de cuidados do estúdio.
          </>
        }
        {...register("termsAgree")}
        error={errors.termsAgree?.message}
      />
      <Checkbox
        label={
          <>
            Confirmo que entendi os procedimentos de higiene e segurança e seguirei as orientações de cuidados.
          </>
        }
        {...register("hygieneConfirm")}
        error={errors.hygieneConfirm?.message}
      />
    </div>
  );
}
