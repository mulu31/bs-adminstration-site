"use client";

import { useState } from "react";
import { LuMail, LuSend } from "react-icons/lu";
import { useTranslations } from "@/components/shared/TranslationContext";
import { useToast } from "@/components/ui/ToastProvider";

export function SubscribeForm() {
  const { t } = useTranslations();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      showToast(t.ui.subscribeInvalid, "error");
      return;
    }

    showToast(t.ui.subscribeSuccess, "success");
    setEmail("");
  };

  return (
    <div className="subscribe-box">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <span className="icon-badge" aria-hidden="true">
            <LuMail />
          </span>
          <h3 className="text-xl font-heading font-semibold text-primary m-0">
            {t.ui.subscribeTitle}
          </h3>
        </div>
        <p className="text-text-secondary text-sm m-0">
          {t.ui.subscribeDescription}
        </p>
      </div>

      <form className="subscribe-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="subscribe-email" className="sr-only">
          {t.ui.subscribePlaceholder}
        </label>
        <input
          id="subscribe-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t.ui.subscribePlaceholder}
          className="form-input"
          autoComplete="email"
          required
        />
        <button type="submit" className="btn btn-primary">
          <LuSend className="icon-interactive" aria-hidden="true" />
          <span>{t.ui.subscribeButton}</span>
        </button>
      </form>
    </div>
  );
}
