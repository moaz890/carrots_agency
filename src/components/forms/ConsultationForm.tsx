"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

type ServiceType = "website" | "seo" | "maintenance" | "other";

interface FormData {
  name: string;
  email: string;
  phone: string;
  website: string;
  service: ServiceType;
  message: string;
}

export default function ConsultationForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    website: "",
    service: "website",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validateForm = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) newErrors.name = "Full name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone or WhatsApp number is required.";
    if (!formData.message.trim()) newErrors.message = "Please describe your project or requirements.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for that field
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus("submitting");

    // Simulate API request
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        website: "",
        service: "website",
        message: "",
      });
    } catch (err) {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white rounded-2xl border border-neutral-200 p-8 md:p-12 shadow-sm text-center flex flex-col items-center gap-6 animate-fadeIn">
        <div className="w-16 h-16 rounded-full bg-success/10 text-success flex items-center justify-center text-3xl">
          ✓
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-bold text-neutral-900">Consultation Booked!</h3>
          <p className="text-neutral-600 text-sm leading-relaxed max-w-sm">
            Thank you for reaching out. Your request has been successfully received. I will review your requirements and contact you within 24 hours to schedule our call.
          </p>
        </div>
        <Button onClick={() => setStatus("idle")} variant="secondary" size="md">
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-neutral-200 p-6 md:p-10 shadow-sm flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold text-neutral-900">Tell me about your project</h2>
        <p className="text-neutral-500 text-xs">Fill out this short form to start your growth journey.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {/* Name */}
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-neutral-700 text-xs font-semibold">
            Full Name <span className="text-primary">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            disabled={status === "submitting"}
            className={`w-full text-sm px-4 py-3 rounded-lg border bg-neutral-50 focus:bg-white transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
              errors.name ? "border-error focus:ring-error/20" : "border-neutral-200"
            }`}
          />
          {errors.name && <span className="text-error text-[10px] font-semibold">{errors.name}</span>}
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-neutral-700 text-xs font-semibold">
            Email Address <span className="text-primary">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            disabled={status === "submitting"}
            className={`w-full text-sm px-4 py-3 rounded-lg border bg-neutral-50 focus:bg-white transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
              errors.email ? "border-error focus:ring-error/20" : "border-neutral-200"
            }`}
          />
          {errors.email && <span className="text-error text-[10px] font-semibold">{errors.email}</span>}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {/* Phone */}
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-neutral-700 text-xs font-semibold">
            Phone / WhatsApp <span className="text-primary">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            disabled={status === "submitting"}
            className={`w-full text-sm px-4 py-3 rounded-lg border bg-neutral-50 focus:bg-white transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
              errors.phone ? "border-error focus:ring-error/20" : "border-neutral-200"
            }`}
          />
          {errors.phone && <span className="text-error text-[10px] font-semibold">{errors.phone}</span>}
        </div>

        {/* Website URL */}
        <div className="flex flex-col gap-2">
          <label htmlFor="website" className="text-neutral-700 text-xs font-semibold">
            Current Website URL <span className="text-neutral-400 font-normal">(Optional)</span>
          </label>
          <input
            type="url"
            id="website"
            name="website"
            value={formData.website}
            onChange={handleChange}
            placeholder="https://example.com"
            disabled={status === "submitting"}
            className="w-full text-sm px-4 py-3 rounded-lg border border-neutral-200 bg-neutral-50 focus:bg-white transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
      </div>

      {/* Service Type */}
      <div className="flex flex-col gap-2">
        <label htmlFor="service" className="text-neutral-700 text-xs font-semibold">
          What service do you need?
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          disabled={status === "submitting"}
          className="w-full text-sm px-4 py-3 rounded-lg border border-neutral-200 bg-neutral-50 focus:bg-white transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none cursor-pointer"
        >
          <option value="website">Website Development</option>
          <option value="seo">SEO Optimization</option>
          <option value="maintenance">Website Maintenance</option>
          <option value="other">Other / General Inquiry</option>
        </select>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-neutral-700 text-xs font-semibold">
          Tell me about your business and goals <span className="text-primary">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Describe what your business does, your target audience, and what you hope to achieve with this project..."
          disabled={status === "submitting"}
          className={`w-full text-sm px-4 py-3 rounded-lg border bg-neutral-50 focus:bg-white transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none ${
            errors.message ? "border-error focus:ring-error/20" : "border-neutral-200"
          }`}
        />
        {errors.message && <span className="text-error text-[10px] font-semibold">{errors.message}</span>}
      </div>

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full justify-center py-4 text-sm mt-2"
      >
        {status === "submitting" ? "Submitting..." : "Schedule Free Consultation"}
      </Button>

      {status === "error" && (
        <p className="text-error text-xs text-center font-semibold animate-pulse">
          Something went wrong. Please try again or contact us directly on WhatsApp.
        </p>
      )}
    </form>
  );
}
