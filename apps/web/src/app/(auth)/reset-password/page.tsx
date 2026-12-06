"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowLeft, Check, CheckCircle2, Loader2 } from "lucide-react";

import { AuthShell, PasswordInput } from "@/components/auth";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

import {
  resetPasswordSchema,
  ResetPasswordFormData,
} from "@/lib/validations/auth";
import { resetPassword } from "@/lib/api/auth";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
    mode: "onTouched",
  });

  const passwordValue = form.watch("password");
  const hasMinLength = passwordValue.length >= 8;

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (!token) return;
    try {
      setError(null);
      await resetPassword(token, data.password);
      setSuccess(true);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Une erreur est survenue. Réessaie.");
      }
    }
  };

  // No token in URL
  if (!token) {
    return (
      <AuthShell title="Lien invalide">
        <div className="space-y-6">
          <div className="flex justify-center">
            <div className="rounded-full bg-destructive/10 p-3">
              <AlertCircle className="h-6 w-6 text-destructive" />
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Ce lien de réinitialisation est invalide. Demande un nouveau lien.
          </p>
          <div className="flex flex-col items-center gap-3">
            <Link href="/forgot-password">
              <Button variant="outline">Demander un nouveau lien</Button>
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour à la connexion
            </Link>
          </div>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title={success ? "Mot de passe réinitialisé" : "Nouveau mot de passe"}
      description={
        success
          ? "Tu peux maintenant te connecter."
          : "Choisis un nouveau mot de passe."
      }
    >
      <div className="space-y-6">
        {success ? (
          <div className="space-y-6">
            <div className="flex justify-center">
              <div className="rounded-full bg-green-500/10 p-3">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Ton mot de passe a été réinitialisé avec succès.
            </p>
            <div className="text-center">
              <Link href="/login">
                <Button className="w-full h-11 font-medium">Se connecter</Button>
              </Link>
            </div>
          </div>
        ) : (
          <>
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  {error}
                  <Link
                    href="/forgot-password"
                    className="block mt-2 underline"
                  >
                    Demander un nouveau lien
                  </Link>
                </AlertDescription>
              </Alert>
            )}

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nouveau mot de passe</FormLabel>
                      <FormControl>
                        <PasswordInput
                          placeholder="8 caractères minimum"
                          autoComplete="new-password"
                          disabled={form.formState.isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <p
                        className={cn(
                          "flex items-center gap-1.5 text-xs transition-colors",
                          hasMinLength ? "text-emerald-400" : "text-muted-foreground"
                        )}
                      >
                        <Check
                          className={cn("h-3.5 w-3.5", hasMinLength ? "opacity-100" : "opacity-40")}
                        />
                        8 caractères minimum
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirmer le mot de passe</FormLabel>
                      <FormControl>
                        <PasswordInput
                          placeholder="Retape ton mot de passe"
                          autoComplete="new-password"
                          disabled={form.formState.isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full h-11 mt-2 font-medium"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Réinitialisation...
                    </>
                  ) : (
                    "Réinitialiser le mot de passe"
                  )}
                </Button>
              </form>
            </Form>

            <div className="text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                Retour à la connexion
              </Link>
            </div>
          </>
        )}
      </div>
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  );
}
