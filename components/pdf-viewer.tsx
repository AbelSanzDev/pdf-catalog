"use client";

import { useState, useEffect, useRef } from "react";
import { FileText } from "lucide-react";

interface PdfViewerProps {
  pdfUrl: string;
}

export function PdfViewer({ pdfUrl }: PdfViewerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Resetear estados cuando cambia la URL
    setIsLoading(true);
    setHasError(false);

    // Limpiar timeout anterior si existe
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const handleLoad = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      setIsLoading(false);
      setHasError(false);
    };

    // Verificar si el iframe ya está cargado (por ejemplo, desde caché)
    const checkIfLoaded = () => {
      const iframe = iframeRef.current;
      if (iframe) {
        try {
          // Si el iframe tiene contenido, probablemente ya cargó
          if (
            iframe.contentDocument?.readyState === "complete" ||
            iframe.contentWindow?.document?.readyState === "complete"
          ) {
            handleLoad();
            return;
          }
        } catch (e) {
          // Error de CORS es normal, continuar con el evento load
        }
      }
    };

    // Verificar después de un pequeño delay para dar tiempo al iframe
    const checkTimeout = setTimeout(checkIfLoaded, 100);

    // Timeout para detectar si el PDF no carga después de 10 segundos
    timeoutRef.current = setTimeout(() => {
      setIsLoading((prevLoading) => {
        if (prevLoading) {
          setHasError(true);
          return false;
        }
        return prevLoading;
      });
    }, 10000);

    // Verificar si el iframe cargó correctamente
    const iframe = iframeRef.current;
    if (iframe) {
      iframe.addEventListener("load", handleLoad);
    }

    return () => {
      clearTimeout(checkTimeout);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (iframe) {
        iframe.removeEventListener("load", handleLoad);
      }
    };
  }, [pdfUrl]);

  return (
    <div className="relative h-full w-full max-w-full overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted/50 backdrop-blur-sm">
          <div className="text-center px-4">
            <div className="relative mx-auto w-fit">
              <FileText className="h-8 w-8 animate-pulse text-primary/60 sm:h-10 sm:w-10 md:h-12 md:w-12" />
              <div className="absolute inset-0 mx-auto h-8 w-8 animate-ping text-primary/20 sm:h-10 sm:w-10 md:h-12 md:w-12" />
            </div>
            <p className="mt-3 text-xs font-medium text-foreground sm:mt-4 sm:text-sm">
              Cargando catálogo...
            </p>
            <p className="mt-1.5 text-[10px] text-muted-foreground sm:mt-2 sm:text-xs">
              Por favor espera un momento
            </p>
          </div>
        </div>
      )}

      {hasError && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-destructive/5 backdrop-blur-sm">
          <div className="text-center max-w-md px-4">
            <FileText className="mx-auto h-8 w-8 text-destructive/80 sm:h-10 sm:w-10 md:h-12 md:w-12" />
            <p className="mt-3 text-xs font-medium text-destructive sm:mt-4 sm:text-sm">
              Error al cargar el catálogo
            </p>
            <p className="mt-1.5 text-[10px] text-muted-foreground sm:mt-2 sm:text-xs">
              Asegúrate de que el archivo existe en la ruta especificada
            </p>
          </div>
        </div>
      )}

      <iframe
        ref={iframeRef}
        src={pdfUrl}
        className="h-full w-full max-w-full border-0 overflow-hidden"
        title="Visor de catálogo PDF"
        style={{ maxWidth: "100%", overflow: "hidden" }}
      />
    </div>
  );
}
