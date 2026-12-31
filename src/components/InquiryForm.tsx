import { useState, type ChangeEvent, type FormEvent } from "react";
import type { FormStatus, ProductInterest } from "../types";

const emptyForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  product: "steel" as ProductInterest,
  country: "",
  quantity: "",
  message: "",
};

const productOptions: { value: ProductInterest; label: string }[] = [
  { value: "steel", label: "Steel products" },
  { value: "brass", label: "Brass products" },
  { value: "logistics", label: "Import / export logistics" },
  { value: "both", label: "Steel & brass" },
  { value: "other", label: "Other / not sure" },
];

interface InquiryFormProps {
  initialProduct?: string;
  formId?: string;
  onSuccess?: () => void;
}

export function InquiryForm({
  initialProduct,
  formId = "inquiry-form",
  onSuccess,
}: InquiryFormProps) {
  const [form, setForm] = useState({
    ...emptyForm,
    product: (initialProduct as ProductInterest) || emptyForm.product,
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");

  const update =
    (field: keyof typeof emptyForm) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      setError("");
    };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please enter your name, email, and inquiry details.");
      return;
    }
    setStatus("success");
    setForm({ ...emptyForm, product: (initialProduct as ProductInterest) || emptyForm.product });
    onSuccess?.();
    window.setTimeout(() => setStatus("idle"), 6000);
  };

  return (
    <form id={formId} className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="inquiry-form__grid">
        <div className="inquiry-form__field">
          <label htmlFor={`${formId}-name`}>Full name *</label>
          <input
            id={`${formId}-name`}
            type="text"
            name="name"
            autoComplete="name"
            required
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
          />
        </div>
        <div className="inquiry-form__field">
          <label htmlFor={`${formId}-company`}>Company</label>
          <input
            id={`${formId}-company`}
            type="text"
            name="organization"
            autoComplete="organization"
            value={form.company}
            onChange={update("company")}
            placeholder="Company name"
          />
        </div>
        <div className="inquiry-form__field">
          <label htmlFor={`${formId}-email`}>Email *</label>
          <input
            id={`${formId}-email`}
            type="email"
            name="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={update("email")}
            placeholder="you@company.com"
          />
        </div>
        <div className="inquiry-form__field">
          <label htmlFor={`${formId}-phone`}>Phone</label>
          <input
            id={`${formId}-phone`}
            type="tel"
            name="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={update("phone")}
            placeholder="+1 ..."
          />
        </div>
        <div className="inquiry-form__field">
          <label htmlFor={`${formId}-product`}>Product interest</label>
          <select id={`${formId}-product`} name="product" value={form.product} onChange={update("product")}>
            {productOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="inquiry-form__field">
          <label htmlFor={`${formId}-country`}>Country / destination</label>
          <input
            id={`${formId}-country`}
            type="text"
            name="country"
            value={form.country}
            onChange={update("country")}
            placeholder="Delivery country or port"
          />
        </div>
        <div className="inquiry-form__field inquiry-form__field--wide">
          <label htmlFor={`${formId}-quantity`}>Estimated quantity</label>
          <input
            id={`${formId}-quantity`}
            type="text"
            name="quantity"
            value={form.quantity}
            onChange={update("quantity")}
            placeholder="e.g. 2 containers, 50 MT, annual program"
          />
        </div>
        <div className="inquiry-form__field inquiry-form__field--full">
          <label htmlFor={`${formId}-message`}>Inquiry details *</label>
          <textarea
            id={`${formId}-message`}
            name="message"
            required
            rows={4}
            value={form.message}
            onChange={update("message")}
            placeholder="Grades, sizes, incoterms, target dates, and any other requirements..."
          />
        </div>
      </div>
      {error && (
        <p className="form-feedback form-feedback--error" role="alert">
          {error}
        </p>
      )}
      {status === "success" && (
        <p className="form-feedback form-feedback--success" role="status">
          Thank you — your inquiry has been received. Our trade desk will respond shortly.
        </p>
      )}
      <button type="submit" className="btn btn--primary inquiry-form__submit" disabled={status === "success"}>
        Submit inquiry
      </button>
    </form>
  );
}