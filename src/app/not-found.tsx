import Link from "next/link";
import { Container } from "@/components/common/Container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start justify-center py-24">
      <p className="text-sm font-medium text-foreground/60">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Page not found</h1>
      <p className="mt-2 text-sm text-foreground/70">The requested page could not be found.</p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
      >
        Return Home
      </Link>
    </Container>
  );
}
