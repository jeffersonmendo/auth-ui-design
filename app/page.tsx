import { AuthVerification } from "@/components/auth-verification"

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <AuthVerification email="usuario@ejemplo.com" />
    </main>
  )
}
