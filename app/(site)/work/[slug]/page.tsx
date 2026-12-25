import { notFound, permanentRedirect } from "next/navigation";
import { getEntry } from "@/lib/queries";
import { entryHref } from "@/lib/registers";

/**
 * The old project URL. Company case studies moved to /portfolio/[slug] and
 * personal projects to /team/<member>/[slug]; this sends old links there.
 */
export default async function LegacyWork({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = getEntry(slug);
  if (!found) notFound();
  permanentRedirect(entryHref(found.register.id, slug));
}
