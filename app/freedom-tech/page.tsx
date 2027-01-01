import { permanentRedirect } from "next/navigation";

// Keep a short shareable URL and one canonical service page.
export default function FreedomTechPage() {
  permanentRedirect("/services/freedom-tech");
}
