import { buildWhatsAppLink } from "@/lib/whatsapp";

/**
 * Serena Estética is a fictional clinic (ClickFocus portfolio demo).
 * WhatsApp opens ClickFocus's own number. The other contact data are placeholders — replace before any real use.
 */
export const site = {
  name: "Serena Estética",
  tagline: "Estética facial e corporal",
  agency: { name: "ClickFocus", url: "#" },
  contact: {
    whatsappDisplay: "Falar pelo WhatsApp",
    whatsappNumber: "5527992249680",
    email: "contato@seudominio.com.br",
    address: "Rua Exemplo, 000 — Bairro, Cidade/UF",
    hours: "Seg. a sex., 9h–19h · Sáb., 9h–13h",
    instagram: "@seuperfil",
  },
} as const;

export const whatsappMessages = {
  evaluation: "Olá! Gostaria de agendar uma avaliação na Serena Estética.",
  treatment: (name: string) =>
    `Olá! Gostaria de saber mais sobre ${name} e agendar uma avaliação na Serena Estética.`,
} as const;

/** Closes every message, so both sides know which site it came from and who receives it. */
const whatsappOrigin = `\n\n(Enviado pelo site da Serena, criado pela ${site.agency.name})`;

export const whatsappLink = (message: string = whatsappMessages.evaluation) =>
  buildWhatsAppLink(site.contact.whatsappNumber, message + whatsappOrigin);

export const navItems = [
  { href: "#tratamentos", label: "Tratamentos" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#duvidas", label: "Dúvidas" },
] as const;
