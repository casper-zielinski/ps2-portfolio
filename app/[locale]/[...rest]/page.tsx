import { notFound } from "next/navigation";

// Unbekannte Adressen landen in app/[locale]/not-found.tsx
export default function UnknownPage() {
  notFound();
}
