import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";
import catalogos from "@/data/catalogos.json";
import { PdfCover } from "@/components/pdf-cover";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Header */}
      <header className="relative border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6 sm:py-8 md:py-12">
          <div className="max-w-3xl">
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
              Catálogos de Moda
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
              Descubre nuestra colección exclusiva. Explora los catálogos y
              encuentra tu estilo perfecto.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-3 py-8 sm:px-4 sm:py-12 md:py-16">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="mb-2 text-xl font-semibold tracking-tight sm:text-2xl">
            Nuestros Catálogos
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Selecciona un catálogo para explorar
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:gap-8 lg:grid-cols-3">
          {catalogos.map((catalogo) => (
            <Link
              key={catalogo.id}
              href={`/catalogo/${catalogo.urlSlug}`}
              className="block"
            >
              <Card className="group relative overflow-hidden border-0 bg-card shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 active:scale-[0.98] cursor-pointer h-full flex flex-col">
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-muted to-muted/50">
                  <PdfCover
                    pdfUrl={catalogo.rutaPdf}
                    alt={catalogo.nombre}
                    className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Badge overlay */}
                  <div className="absolute left-3 top-3 z-10 sm:left-4 sm:top-4">
                    <Badge
                      variant="secondary"
                      className="bg-background/90 backdrop-blur-sm text-[10px] font-medium sm:text-xs pointer-events-none"
                    >
                      {catalogo.categoria}
                    </Badge>
                  </div>
                </div>

                <CardHeader className="space-y-2 px-4 pt-4 sm:space-y-3 sm:px-6">
                  <CardTitle className="text-lg font-semibold tracking-tight text-foreground leading-tight sm:text-xl">
                    {catalogo.nombre}
                  </CardTitle>
                  <CardDescription className="line-clamp-2 text-xs leading-relaxed sm:text-sm">
                    {catalogo.descripcion}
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-4 pb-3 sm:px-6 sm:pb-4">
                  <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground sm:gap-2 sm:text-xs">
                    <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    <span>
                      {new Date(catalogo.fechaPublicacion).toLocaleDateString(
                        "es-ES",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </span>
                  </div>
                </CardContent>

                <CardFooter className="px-4 pb-4 pt-0 mt-auto sm:px-6 sm:pb-6">
                  <div className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 text-sm sm:text-base pointer-events-none">
                    Ver Catálogo
                  </div>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-border/50 bg-background/50 py-6 backdrop-blur-sm sm:mt-20 sm:py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:justify-between sm:gap-4">
            <p className="text-xs text-muted-foreground sm:text-sm">
              © 2025 Catálogos de Moda. Todos los derechos reservados.
            </p>
            <div className="flex gap-4 text-xs text-muted-foreground sm:gap-6 sm:text-sm">
              <Link
                href="#"
                className="hover:text-foreground transition-colors active:text-foreground"
              >
                Privacidad
              </Link>
              <Link
                href="#"
                className="hover:text-foreground transition-colors active:text-foreground"
              >
                Términos
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
