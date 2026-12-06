"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { AlertCircle, Check, ChevronDown, Loader2 } from "lucide-react";

import { AuthShell, PasswordInput } from "@/components/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NumberInput } from "@/components/ui/number-input";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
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

import { registerSchema, RegisterFormData } from "@/lib/validations/auth";
import { useAuthStore } from "@/stores/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [showOptionalProfile, setShowOptionalProfile] = useState(false);
  const register = useAuthStore((state) => state.register);

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      birthDate: undefined,
      height: null,
    },
  });

  const passwordValue = form.watch("password");
  const hasMinLength = passwordValue.length >= 8;

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setError(null);
      await register(data.name, data.email, data.password, data.birthDate, data.height);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec de l'inscription");
    }
  };

  return (
    <AuthShell
      activeTab="register"
      title="Crée ton compte"
      description="Commence à suivre tes séances et ta progression."
    >
      <div className="space-y-5">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nom</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ton prénom ou pseudo"
                      autoComplete="name"
                      className="h-11 bg-zinc-900/60 border-zinc-800"
                      disabled={form.formState.isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>E-mail</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      inputMode="email"
                      placeholder="toi@exemple.com"
                      autoComplete="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      className="h-11 bg-zinc-900/60 border-zinc-800"
                      disabled={form.formState.isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mot de passe</FormLabel>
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
                      placeholder="Confirme ton mot de passe"
                      autoComplete="new-password"
                      disabled={form.formState.isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Collapsible open={showOptionalProfile} onOpenChange={setShowOptionalProfile}>
              <CollapsibleTrigger asChild>
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-3.5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-zinc-700 hover:text-foreground"
                >
                  <span className="flex items-center gap-2">
                    <span>Infos profil</span>
                    <span className="text-xs text-zinc-500">optionnel</span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      showOptionalProfile && "rotate-180"
                    )}
                  />
                </button>
              </CollapsibleTrigger>

              <CollapsibleContent className="pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="birthDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date de naissance</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            max={format(new Date(), "yyyy-MM-dd")}
                            className="h-11 bg-zinc-900/60 border-zinc-800 [color-scheme:dark]"
                            disabled={form.formState.isSubmitting}
                            value={field.value ?? ""}
                            onChange={(e) => field.onChange(e.target.value || undefined)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="height"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Taille (cm)</FormLabel>
                        <FormControl>
                          <NumberInput
                            min={50}
                            max={300}
                            step={1}
                            placeholder="175"
                            className="h-11 bg-zinc-900/60 border-zinc-800"
                            disabled={form.formState.isSubmitting}
                            value={field.value}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CollapsibleContent>
            </Collapsible>

            <Button
              type="submit"
              className="w-full h-11 mt-2 font-medium"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Création du compte...
                </>
              ) : (
                "Créer mon compte"
              )}
            </Button>
          </form>
        </Form>
      </div>
    </AuthShell>
  );
}
