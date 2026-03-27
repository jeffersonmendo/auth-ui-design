"use client"

import * as React from "react"
import { OTPInput } from "./otp-input"
import { Button } from "@/components/ui/button"
import { Loader2, Smartphone, Keyboard, Check, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

type AuthMethod = "code" | "link"

interface AuthVerificationProps {
  email?: string
}

export function AuthVerification({
  email = "usuario@ejemplo.com",
}: AuthVerificationProps) {
  const [method, setMethod] = React.useState<AuthMethod>("code")
  const [code, setCode] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)
  const [linkStatus, setLinkStatus] = React.useState<"idle" | "pending" | "success">("idle")

  const handleCodeSubmit = async () => {
    if (code.length !== 6) return
    setIsLoading(true)
    // Simular verificación de código
    await new Promise((resolve) => setTimeout(resolve, 1500))
    console.log("[v0] Código verificado:", code)
    setIsLoading(false)
  }

  const handleLinkClick = async () => {
    setLinkStatus("pending")
    // Simular envío de link mágico
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log("[v0] Link de verificación enviado")
    // En un caso real, aquí esperarías la confirmación vía WebSocket o polling
    setTimeout(() => {
      setLinkStatus("success")
    }, 3000)
  }

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-10 h-10 mx-auto mb-6 rounded-full bg-foreground flex items-center justify-center">
          <svg
            className="w-5 h-5 text-background"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <h1 className="text-xl sm:text-2xl font-semibold text-foreground mb-2 text-balance">
          Verifica tu identidad
        </h1>
        <p className="text-sm text-muted-foreground">
          Enviamos un código de verificación a{" "}
          <span className="text-foreground font-medium">{email}</span>
        </p>
      </div>

      {/* Method Selector */}
      <div className="flex gap-2 p-1 bg-secondary rounded-lg mb-6">
        <button
          onClick={() => setMethod("code")}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-sm font-medium transition-all",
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
            "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-sm font-medium transition-all",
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
      <div className="min-h-[200px]">
        {method === "code" ? (
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="block text-sm font-medium text-muted-foreground">
                Ingresa el código de 6 dígitos
              </label>
              <div className="flex justify-center">
                <OTPInput
                  value={code}
                  onChange={setCode}
                  disabled={isLoading}
                />
              </div>
            </div>

            <Button
              className="w-full h-11"
              onClick={handleCodeSubmit}
              disabled={code.length !== 6 || isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Verificando...
                </>
              ) : (
                <>
                  Verificar código
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              ¿No recibiste el código?{" "}
              <button className="text-foreground hover:underline font-medium">
                Reenviar
              </button>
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
                    Abre el enlace desde el dispositivo donde recibiste el correo y se verificará automáticamente.
                  </p>
                </div>
              </div>
            </div>

            {linkStatus === "idle" && (
              <Button
                className="w-full h-11"
                onClick={handleLinkClick}
              >
                <Smartphone className="w-4 h-4 mr-2" />
                Abrir enlace de verificación
              </Button>
            )}

            {linkStatus === "pending" && (
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-3 rounded-lg bg-secondary">
                  <div className="relative">
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
                    <div className="absolute inset-0 w-3 h-3 bg-blue-500 rounded-full animate-ping opacity-75" />
                  </div>
                  <span className="text-sm text-foreground">
                    Esperando confirmación...
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Revisa tu correo y haz clic en el enlace de verificación
                </p>
              </div>
            )}

            {linkStatus === "success" && (
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-3 rounded-lg bg-green-500/10 border border-green-500/20">
                  <Check className="w-5 h-5 text-green-500" />
                  <span className="text-sm text-green-500 font-medium">
                    ¡Verificación exitosa!
                  </span>
                </div>
              </div>
            )}

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-background px-3 text-muted-foreground">
                  o verifica manualmente
                </span>
              </div>
            </div>

            <button
              onClick={() => setMethod("code")}
              className="w-full py-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Usar código de verificación →
            </button>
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
