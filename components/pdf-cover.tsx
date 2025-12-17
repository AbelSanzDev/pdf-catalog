"use client";

import { useEffect, useState } from "react";
import { FileText } from "lucide-react";

interface PdfCoverProps {
  pdfUrl: string;
  alt?: string;
  className?: string;
}

export function PdfCover({
  pdfUrl,
  alt = "Portada del catálogo",
  className = "",
}: PdfCoverProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadPdfFirstPage() {
      if (typeof window === "undefined") return;

      try {
        setIsLoading(true);
        setHasError(false);

        // Importar pdfjs-dist
        const pdfjsLib = await import("pdfjs-dist");

        // Configurar el worker usando unpkg CDN
        const version = pdfjsLib.version || "4.0.379";
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${version}/build/pdf.worker.min.mjs`;

        // Cargar el PDF
        const loadingTask = pdfjsLib.getDocument({
          url: pdfUrl,
          verbosity: 0,
        });
        const pdf = await loadingTask.promise;

        if (!isMounted) return;

        // Obtener la primera página
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 2.5 });

        // Crear un canvas para renderizar
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("No se pudo obtener el contexto del canvas");
        }

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        // Renderizar la página
        await page.render({
          canvasContext: context,
          viewport: viewport,
        }).promise;

        if (!isMounted) return;

        // Convertir a imagen
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);

        if (isMounted) {
          setImageUrl(dataUrl);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Error al cargar la portada del PDF:", error);
        console.error("PDF URL:", pdfUrl);
        if (isMounted) {
          setHasError(true);
          setIsLoading(false);
        }
      }
    }

    loadPdfFirstPage();

    return () => {
      isMounted = false;
    };
  }, [pdfUrl]);

  if (isLoading) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/50 ${className}`}
      >
        <div className="text-center">
          <FileText className="mx-auto h-8 w-8 animate-pulse text-primary/40" />
          <p className="mt-2 text-xs font-medium text-muted-foreground">
            Cargando portada...
          </p>
        </div>
      </div>
    );
  }

  if (hasError || !imageUrl) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/50 ${className}`}
      >
        <div className="text-center">
          <FileText className="mx-auto h-8 w-8 text-muted-foreground/50" />
          <p className="mt-2 text-xs text-muted-foreground">Error al cargar</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={alt}
      className={`h-full w-full object-cover transition-transform duration-500 ${className}`}
      onError={(e) => {
        console.error("Error al mostrar la imagen:", e);
        setHasError(true);
      }}
    />
  );
}
