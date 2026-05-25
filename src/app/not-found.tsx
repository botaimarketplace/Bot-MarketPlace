import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-6xl font-bold text-text-primary">404</h1>
      <p className="mt-4 text-lg text-text-secondary">Page not found. Let us help you find what you need.</p>
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link href="/"><Button variant="primary">Go Home</Button></Link>
        <Link href="/services/bots"><Button variant="outline">Browse Bots</Button></Link>
        <Link href="/contact"><Button variant="outline">Contact Us</Button></Link>
      </div>
    </Container>
  );
}
