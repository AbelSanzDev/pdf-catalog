import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import catalogos from "@/data/catalogos.json";
import { PdfViewer } from "@/components/pdf-viewer";

export const dynamicParams = true;

export function generateStaticParams() {
  return catalogos.map((catalogo) => ({
    slug: catalogo.urlSlug,
  }));
}

export default async function CatalogoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const catalogo = catalogos.find((c) => c.urlSlug === slug);

  if (!catalogo) {
    notFound();
  }

  return (
    <div className="flex h-screen flex-col bg-gradient-to-b from-background to-muted/20 overflow-hidden max-w-full">
      <header className="shrink-0 border-b border-border/50 bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80 w-full">
        <div className="container mx-auto flex items-center gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-4 md:py-5 max-w-full">
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="h-9 w-9 shrink-0 hover:bg-muted active:bg-muted transition-colors sm:h-10 sm:w-10"
          >
            <Link href="/">
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </Link>
          </Button>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 mb-1 sm:gap-2">
              <Badge variant="secondary" className="text-[10px] sm:text-xs">
                {catalogo.categoria}
              </Badge>
            </div>
            <h1 className="text-base font-semibold tracking-tight text-foreground truncate leading-tight sm:text-lg md:text-xl">
              {catalogo.nombre}
            </h1>
          </div>
        </div>
      </header>

      {/* PDF Viewer */}
      <main className="flex-1 overflow-hidden w-full max-w-full">
        <div className="h-full w-full max-w-full overflow-hidden px-2 sm:px-4 md:px-6 lg:px-8">
          <PdfViewer pdfUrl={catalogo.rutaPdf} />
        </div>
      </main>
    </div>
  );
}
