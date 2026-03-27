"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Loader2, Smartphone, Keyboard, Check, Copy, RefreshCw } from "lucide-react"
import { cn } from "@/lib/utils"

type AuthMethod = "code" | "link"

// Genera un código aleatorio de 6 dígitos
function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export function AuthVerification() {
  const [method, setMethod] = React.useState<AuthMethod>("code")
  const [generatedCode, setGeneratedCode] = React.useState<string | null>(null)
  const [copied, setCopied] = React.useState(false)
  const [linkStatus, setLinkStatus] = React.useState<"idle" | "pending" | "success">("idle")

  // Generar código solo en el cliente para evitar hydration mismatch
  React.useEffect(() => {
    setGeneratedCode(generateCode())
  }, [])

  const handleCopyCode = async () => {
    if (!generatedCode) return
    await navigator.clipboard.writeText(generatedCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleRegenerateCode = () => {
    setGeneratedCode(generateCode())
    setCopied(false)
  }

  const handleLinkClick = async () => {
    setLinkStatus("pending")
    // Simula espera de verificación automática
    setTimeout(() => {
      setLinkStatus("success")
    }, 4000)
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-12 h-12 mx-auto mb-6 rounded-full bg-foreground flex items-center justify-center">
          <svg
            className="w-6 h-6 text-background"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <h1 className="text-xl sm:text-2xl font-semibold text-foreground mb-2 text-balance">
          Autoriza tu sesión
        </h1>
        <p className="text-sm text-muted-foreground text-pretty">
          Usa el código o vincula automáticamente desde tu dispositivo
        </p>
      </div>

      {/* Method Selector */}
      <div className="flex gap-2 p-1 bg-secondary rounded-lg mb-6">
        <button
          onClick={() => setMethod("code")}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-sm font-medium transition-all min-h-[44px]",
            method === "code"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Keyboard className="w-4 h-4" />
          <span>Código</span>
        </button>
        <button
          onClick={() => setMethod("link")}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-sm font-medium transition-all min-h-[44px]",
            method === "link"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Smartphone className="w-4 h-4" />
          <span>Automático</span>
        </button>
      </div>

      {/* Content */}
      <div className="min-h-[240px]">
        {method === "code" ? (
          <div className="space-y-6">
            {/* Instrucciones */}
            <div className="p-4 rounded-lg border border-border bg-card">
              <p className="text-sm text-muted-foreground text-center">
                Copia este código y pégalo en la página de verificación
              </p>
            </div>

            {/* Código generado */}
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-2">
                {(generatedCode ?? "------").split("").map((digit, index) => (
                  <div
                    key={index}
                    className="w-12 h-14 sm:w-14 sm:h-16 flex items-center justify-center rounded-lg bg-secondary border border-border text-2xl sm:text-3xl font-mono font-semibold text-foreground"
                  >
                    {digit}
                  </div>
                ))}
              </div>
            </div>

            {/* Acciones */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 h-11 min-h-[44px]"
                onClick={handleRegenerateCode}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Nuevo código
              </Button>
              <Button
                className="flex-1 h-11 min-h-[44px]"
                onClick={handleCopyCode}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copiar código
                  </>
                )}
              </Button>
            </div>

            <p className="text-center text-xs text-muted-foreground">
              El código expira en 5 minutos
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="p-4 rounded-lg border border-border bg-card">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5 text-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground mb-1">
                    Vinculación automática
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Presiona el botón y confirma en tu otro dispositivo. La verificación se completará automáticamente.
                  </p>
                </div>
              </div>
            </div>

            {linkStatus === "idle" && (
              <Button
                className="w-full h-12 min-h-[44px] text-base"
                onClick={handleLinkClick}
              >
                <Smartphone className="w-5 h-5 mr-2" />
                Vincular automáticamente
              </Button>
            )}

            {linkStatus === "pending" && (
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-secondary">
                  <Loader2 className="w-5 h-5 animate-spin text-foreground" />
                  <span className="text-sm text-foreground font-medium">
                    Esperando confirmación...
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Confirma la solicitud en tu otro dispositivo
                </p>
              </div>
            )}

            {linkStatus === "success" && (
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-3 px-5 py-3 rounded-lg bg-green-500/10 border border-green-500/20">
                  <Check className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-green-500 font-medium">
                    Vinculación exitosa
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Redirigiendo...
                </p>
              </div>
            )}

            {linkStatus !== "success" && (
              <>
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-background px-3 text-muted-foreground">
                      o usa el código manual
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setMethod("code")}
                  className="w-full py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors min-h-[44px]"
                >
                  Usar código de verificación
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-8 pt-6 border-t border-border">
        <p className="text-center text-xs text-muted-foreground">
          ¿Necesitas ayuda?{" "}
          <button className="text-foreground hover:underline">
            Contactar soporte
          </button>
        </p>
      </div>
    </div>
  )
}
