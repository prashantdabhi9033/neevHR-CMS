// Client-side checks for the lead forms (DemoForm, LeadPopup). The API
// repeats the essential checks; these exist so each error is shown next to
// its field and announced by screen readers (audit A11Y-03).

export type FieldErrors = Partial<Record<"name" | "email" | "company" | "size", string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLead(data: Record<string, FormDataEntryValue>): FieldErrors {
  const v = (k: string) => String(data[k] ?? "").trim();
  const errors: FieldErrors = {};
  if (!v("name")) errors.name = "Enter your full name.";
  if (!v("email")) errors.email = "Enter your work email.";
  else if (!emailRe.test(v("email"))) errors.email = "Enter a valid email address, like name@company.com.";
  if (!v("company")) errors.company = "Enter your company name.";
  if (!v("size")) errors.size = "Select your employee count.";
  return errors;
}

// Order in which fields appear, so focus goes to the first one in error.
export const LEAD_FIELD_ORDER = ["name", "email", "company", "size"] as const;
