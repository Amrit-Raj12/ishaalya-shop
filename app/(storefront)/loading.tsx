
import { BrandLoader } from "@/components/feedback/brand-loader";

export default function StorefrontLoading() {
  return (
    <main className="min-h-screen bg-surface pt-28">
      <BrandLoader message="Discovering timeless elegance..." />
    </main>
  );
}