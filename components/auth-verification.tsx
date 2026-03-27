"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Loader2, Check, Copy, RefreshCw, Link2, Unlink } from "lucide-react"

// Genera un código aleatorio de 6 dígitos
function generateCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

type ConnectionStatus = "pending" | "connected"

export function AuthVerification() {
  const [generatedCode, setGeneratedCode] = React.useState<string | null>(null)
  const [copied, setCopied] = React.useState(false)
  const [linkStatus, setLinkStatus] = React.useState<"idle" | "pending" | "success">("idle")
  const [connectionStatus, setConnectionStatus] = React.useState<ConnectionStatus>("pending")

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

  const handleAutoLink = async () => {
    setLinkStatus("pending")
    setTimeout(() => {
      setLinkStatus("success")
      setTimeout(() => {
        setConnectionStatus("connected")
      }, 1500)
    }, 3000)
  }

  const handleDisconnect = () => {
    setConnectionStatus("pending")
    setLinkStatus("idle")
    setGeneratedCode(generateCode())
  }

  // Card de conexión exitosa
  if (connectionStatus === "connected") {
    return (
      <div className="w-full max-w-sm mx-auto">
        <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
          {/* Success icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <Check className="w-8 h-8 text-green-500" />
            </div>
          </div>

          {/* Content */}
          <div className="text-center mb-8">
            <h2 className="text-lg font-semibold text-foreground mb-2">
              Conexión establecida
            </h2>
            <p className="text-sm text-muted-foreground">
              Tu dispositivo está vinculado correctamente
            </p>
          </div>

          {/* Device info */}
          <div className="p-4 rounded-lg bg-secondary/50 border border-border mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center">
                <Link2 className="w-5 h-5 text-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  Chrome en MacOS
                </p>
                <p className="text-xs text-muted-foreground">
                  Vinculado hace unos segundos
                </p>
              </div>
              <div className="w-2 h-2 rounded-full bg-green-500" />
            </div>
          </div>

          {/* Disconnect button */}
          <Button
            variant="outline"
            className="w-full h-11 min-h-[44px] text-destructive hover:text-destructive hover:bg-destructive/10 hover:border-destructive/30"
            onClick={handleDisconnect}
          >
            <Unlink className="w-4 h-4 mr-2" />
            Olvidar conexión
          </Button>
        </div>
      </div>
    )
  }

  // Card de verificación pendiente
  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 sm:px-8 sm:pt-8">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-foreground flex items-center justify-center">
              <svg
                className="w-6 h-6 text-background"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
          </div>
          <h1 className="text-lg font-semibold text-foreground text-center mb-1">
            Autoriza tu sesión
          </h1>
          <p className="text-sm text-muted-foreground text-center">
            Elige cómo verificar tu identidad
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Opción 1: Código manual */}
        <div className="p-6 sm:px-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
              1
            </div>
            <span className="text-sm font-medium text-foreground">Código de verificación</span>
          </div>

          <p className="text-xs text-muted-foreground mb-4">
            Copia el código y pégalo en la página de verificación
          </p>

          {/* Código */}
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-4" suppressHydrationWarning>
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="w-10 h-12 sm:w-11 sm:h-13 flex items-center justify-center rounded-lg bg-secondary border border-border text-xl sm:text-2xl font-mono font-semibold text-foreground"
                suppressHydrationWarning
              >
                {generatedCode ? generatedCode[index] : "-"}
              </div>
            ))}
          </div>

          {/* Acciones código */}
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="flex-1 h-10 min-h-[44px] text-muted-foreground hover:text-foreground"
              onClick={handleRegenerateCode}
            >
              <RefreshCw className="w-4 h-4 mr-1.5" />
              Regenerar
            </Button>
            <Button
              size="sm"
              className="flex-1 h-10 min-h-[44px]"
              onClick={handleCopyCode}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-1.5" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-1.5" />
                  Copiar
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Divider con "o" */}
        <div className="relative px-6 sm:px-8">
          <div className="absolute inset-0 flex items-center px-6 sm:px-8">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-card px-3 text-xs text-muted-foreground">
              o más rápido
            </span>
          </div>
        </div>

        {/* Opción 2: Automático */}
        <div className="p-6 sm:px-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
              2
            </div>
            <span className="text-sm font-medium text-foreground">Vinculación automática</span>
          </div>

          <p className="text-xs text-muted-foreground mb-4">
            Presiona el botón y confirma desde tu otro dispositivo
          </p>

          {linkStatus === "idle" && (
            <Button
              variant="outline"
              className="w-full h-11 min-h-[44px]"
              onClick={handleAutoLink}
            >
              <Link2 className="w-4 h-4 mr-2" />
              Vincular automáticamente
            </Button>
          )}

          {linkStatus === "pending" && (
            <div className="flex items-center justify-center gap-3 h-11 px-4 rounded-lg bg-secondary border border-border">
              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Esperando confirmación...
              </span>
            </div>
          )}

          {linkStatus === "success" && (
            <div className="flex items-center justify-center gap-3 h-11 px-4 rounded-lg bg-green-500/10 border border-green-500/20">
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-500 font-medium">
                Verificado
              </span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 sm:px-8 sm:pb-8">
          <p className="text-center text-xs text-muted-foreground">
            El código expira en 5 minutos
          </p>
        </div>
      </div>
    </div>
  )
}
