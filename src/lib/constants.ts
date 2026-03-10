export const PIERCING_OPTIONS = [
  { value: "", label: "Selecione o piercing" },
  { value: "ear-lobe", label: "Lóbulo da orelha" },
  { value: "ear-helix", label: "Hélice" },
  { value: "ear-tragus", label: "Tragus" },
  { value: "ear-conch", label: "Concha" },
  { value: "ear-industrial", label: "Industrial" },
  { value: "nose-nostril", label: "Narina" },
  { value: "nose-septum", label: "Septo" },
  { value: "eyebrow", label: "Sobrancelha" },
  { value: "lip", label: "Lábio" },
  { value: "tongue", label: "Língua" },
  { value: "navel", label: "Umbigo" },
  { value: "nipple", label: "Mamilo" },
  { value: "other", label: "Outro" },
] as const;

export const JEWELRY_MATERIALS = [
  { value: "", label: "Selecione o material" },
  { value: "titanium", label: "Titânio" },
  { value: "surgical-steel", label: "Aço cirúrgico" },
  { value: "gold", label: "Ouro (14k/18k)" },
  { value: "bioplast", label: "Bioplast" },
  { value: "other", label: "Outro" },
] as const;

export const BODY_AREAS = [
  { value: "", label: "Selecione a área do corpo" },
  { value: "ear", label: "Orelha" },
  { value: "face", label: "Rosto" },
  { value: "oral", label: "Oral" },
  { value: "torso", label: "Tronco" },
  { value: "navel", label: "Umbigo" },
  { value: "other", label: "Outro" },
] as const;

export const TIME_SLOTS = [
  { value: "", label: "Selecione o horário" },
  { value: "09:00", label: "9h" },
  { value: "10:00", label: "10h" },
  { value: "11:00", label: "11h" },
  { value: "12:00", label: "12h" },
  { value: "14:00", label: "14h" },
  { value: "15:00", label: "15h" },
  { value: "16:00", label: "16h" },
  { value: "17:00", label: "17h" },
] as const;

export const STEP_TITLES = [
  "Dados pessoais",
  "Informações do piercing",
  "Informações de saúde",
  "Procedimento",
  "Termos e consentimento",
] as const;
