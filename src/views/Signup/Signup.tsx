"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { routes } from "@/config/site";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import TextFormField from "@/components/TextFormField";
import useRegister from "@/hooks/auth/useRegister";
import { applyApiError } from "@/utils/formHelper";
import AuthCard from "@/components/AuthCard";
import ResendVerificationForm from "@/components/ResendVerificationForm";
import { PASSWORD_HINT, signupSchema, type SignupValues } from "@/utils/validation";

/** `?plan=` values from the pricing section (constants/home.ts). */
const PLANS: Record<string, string> = { free: "Free", starter: "Starter", professional: "Professional", agency: "Agency" };
const link = "font-semibold text-ink underline underline-offset-4";

export default function Signup({ plan }: { plan?: string }) {
  const planName = plan ? PLANS[plan] : undefined;
  /** `registeredEmail` is set (in Redux) once the account is created: the user must verify their email before logging in. */
  const { registeredEmail, register } = useRegister();
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { email: "", password: "", workspaceName: "" },
    mode: "onTouched",
  });
  const { isSubmitting, errors } = form.formState;
  /** 409 EMAIL_TAKEN: offer log in / reset password instead. */
  const [emailTaken, setEmailTaken] = useState(false);

  const onSubmit = form.handleSubmit(async (values) => {
    setEmailTaken(false);
    const res = await register(values);
    if (res.ok) return;
    setEmailTaken(res.error.code === "EMAIL_TAKEN");
    applyApiError(form, res.error, { EMAIL_TAKEN: "email", PASSWORD_TOO_COMMON: "password" });
  });

  if (registeredEmail)
    return (
      <AuthCard title="Check your email" footer={<>Already verified? <Link href={routes.login} className={link}>Log in</Link></>}>
        <Alert variant="success">
          <AlertDescription>
            We&apos;ve sent a verification link to <strong>{registeredEmail}</strong>. Open it to activate your workspace, then log in.
          </AlertDescription>
        </Alert>
        <p className="mt-5 mb-4 text-sm text-muted-foreground">No email after a few minutes? Check your spam folder, or send it again.</p>
        <ResendVerificationForm email={registeredEmail} />
      </AuthCard>
    );

  return (
    <AuthCard
      title="Create your Socia account"
      intro={
        <>
          Set up your workspace in minutes. Free plan available.
          {planName && <Badge className="ml-2 h-6 bg-brand-soft px-2.5 align-middle font-semibold text-brand-fg">{planName} plan</Badge>}
        </>
      }
      footer={<>Already have an account? <Link href={routes.login} className={link}>Log in</Link></>}
    >
      <form onSubmit={onSubmit} noValidate>
        <FieldGroup>
          {errors.root && (
            <Alert variant="destructive">
              <AlertDescription>{errors.root.message}</AlertDescription>
            </Alert>
          )}
          <TextFormField
            control={form.control}
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="Email address"
          />
          {emailTaken && (
            <p className="-mt-3 text-sm text-muted-foreground">
              Is it yours? <Link href={routes.login} className={link}>Log in</Link> or{" "}
              <Link href={routes.forgotPassword} className={link}>reset your password</Link>.
            </p>
          )}
          <TextFormField
            control={form.control}
            name="password"
            label="Password"
            revealable
            autoComplete="new-password"
            maxLength={72}
            placeholder="Password"
            description={PASSWORD_HINT}
          />
          <TextFormField
            control={form.control}
            name="workspaceName"
            label="Company"
            autoComplete="organization"
            maxLength={120}
            placeholder="Company"
          />
          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Creating your workspace…" : "Create my workspace"}
          </Button>
          <p className="text-center text-[13px] leading-normal text-muted-foreground">
            By creating an account, you agree to the <Link href={routes.terms} className={link}>Terms</Link> and{" "}
            <Link href={routes.privacy} className={link}>Privacy Policy</Link>.
          </p>
        </FieldGroup>
      </form>
    </AuthCard>
  );
}
