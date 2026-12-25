import { notFound } from "next/navigation";

/**
 * Catches every URL no other route claims and hands it to
 * app/(site)/not-found.tsx, so a typo still gets the header, footer
 * and the visitor's language instead of the bare framework 404.
 */
export default function Missing() {
  notFound();
}
