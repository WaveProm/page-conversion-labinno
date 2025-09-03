"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import * as yup from "yup";

const defaultSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(50)
    .required("Nom requis")
    .matches(/^([^0-9]*)$/, "Le nom ne doit pas contenir de chiffres"),
  phone: yup
    .string()
    .trim()
    .matches(/^[\d+\s().-]{6,20}$/, "Téléphone invalide")
    .required("Téléphone requis"),

  email: yup
    .string()
    .trim()
    .email("Adresse e-mail invalide")
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i, "Format d’e-mail invalide")
    .max(100, "L’e-mail ne doit pas dépasser 100 caractères")
    .required("E-mail requis"),

  message: yup
    .string()
    .trim()
    .max(2000, "Votre description est trop longue")
    .notRequired(),
});

export default function ContactForm({
  data = {},
  onSubmit,
  schema = defaultSchema,
  validateOnBlur = true,
  redirectUrl,
}) {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const honeypotRef = useRef(null);
  const router = useRouter();

  const setField = (name, value) => setValues((v) => ({ ...v, [name]: value }));

  const validateField = async (field) => {
    try {
      await schema.validateAt(field, values);
      setErrors((e) => ({ ...e, [field]: undefined }));
    } catch (err) {
      setErrors((e) => ({ ...e, [field]: err.message }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypotRef.current?.value) return;

    setSubmitting(true);
    setErrors({});

    try {
      const safe = await schema.validate(values, { abortEarly: false });
      const payload = {
        fields: safe,
        data,
      };

      const res = await fetch("/api/mailto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const { error } = await res
          .json()
          .catch(() => ({ error: "Erreur serveur" }));
        throw new Error(error || "Erreur serveur");
      }

      onSubmit?.(payload);

      router.push(redirectUrl);
    } catch (err) {
      if (err?.name === "ValidationError") {
        const agg = {};
        err.inner?.forEach((e) => {
          if (e.path && !agg[e.path]) agg[e.path] = e.message;
        });
        setErrors(agg);
      } else {
        setErrors((e) => ({ ...e, _form: "Une erreur est survenue" }));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
      {/* honeypot */}
      <input
        ref={honeypotRef}
        type="text"
        name="company"
        tabIndex="-1"
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {/* NOM */}
      <div>
        <label htmlFor="name"></label>
        <input
          id="name"
          name="name"
          value={values.name}
          onChange={(e) => setField("name", e.target.value)}
          onBlur={validateOnBlur ? () => validateField("name") : undefined}
          required
          disabled={submitting}
          className="w-full p-2  bg-[#F6F9FC] font-light text-[14px] shadow-[0_0_0_1px_rgba(0,0,0,0.1)] focus:shadow-[0_0_0_1px_rgba(0,0,0,0.2)] transition-shadow duration-300 ease-in"
          placeholder="Votre nom"
        />
        {errors.name && (
          <small className="text-sm text-red-400">{errors.name}</small>
        )}
      </div>

      {/* TÉLÉPHONE */}
      <div>
        <label htmlFor="phone"></label>
        <input
          id="phone"
          name="phone"
          inputMode="tel"
          value={values.phone}
          onChange={(e) => setField("phone", e.target.value)}
          onBlur={validateOnBlur ? () => validateField("phone") : undefined}
          required
          disabled={submitting}
          className="w-full p-2  bg-[#F6F9FC] font-light text-[14px] shadow-[0_0_0_1px_rgba(0,0,0,0.1)] focus:shadow-[0_0_0_1px_rgba(0,0,0,0.2)] transition-shadow duration-300 ease-in"
          placeholder="Votre téléphone"
        />
        {errors.phone && (
          <small className=" text-sm text-red-400">{errors.phone}</small>
        )}
      </div>

      {/* EMAIL */}
      <div>
        <label htmlFor="email"></label>
        <input
          id="email"
          name="email"
          value={values.email}
          onChange={(e) => setField("email", e.target.value)}
          onBlur={validateOnBlur ? () => validateField("email") : undefined}
          required
          disabled={submitting}
          className="w-full p-2  bg-[#F6F9FC] font-light text-[14px] shadow-[0_0_0_1px_rgba(0,0,0,0.1)] focus:shadow-[0_0_0_1px_rgba(0,0,0,0.2)] transition-shadow duration-300 ease-in"
          placeholder="Votre email principal"
        />
        {errors.email && (
          <small className=" text-sm text-red-400">{errors.email}</small>
        )}
      </div>

      {/* DESCRIPTION */}
      <div>
        <label htmlFor="message"></label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => setField("message", e.target.value)}
          onBlur={validateOnBlur ? () => validateField("message") : undefined}
          disabled={submitting}
          className="w-full p-2  bg-[#F6F9FC] font-light text-[14px] shadow-[0_0_0_1px_rgba(0,0,0,0.1)] focus:shadow-[0_0_0_1px_rgba(0,0,0,0.2)] transition-shadow duration-300 ease-in"
          placeholder="Décrivez votre besoin (optionnel)"
        />
        {errors.message && (
          <small className="text-sm text-red-400">{errors.message}</small>
        )}
      </div>

      {errors._form && (
        <small className="text-sm text-red-400">{errors._form}</small>
      )}
      <div className="flex flex-row gap-2 -translate-y-2.5">
        <small className="text-[#25d366]">
          zéro engagement | données protégées | réponse max. 72H
        </small>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`
          italic
          inline-block
          px-[clamp(1rem,5vw,1.5rem)]
          py-[clamp(0.75rem,2vw,1.25rem)]
          text-base
          bg-[#78FAAE]
          shadow-[0_6px_12px_rgba(0,0,0,0.10),0_0_0_1px_rgba(0,0,0,0.05)]
          text-gray-800
          transition-all duration-500 ease-in-out
          hover:text-white
        `}
      >
        {submitting ? "Validation…" : "Je reçois mon devis offert"}
      </button>
    </form>
  );
}
