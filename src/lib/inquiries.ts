import { inquiryEmailSubject } from "./close";
import { sql } from "./db";

export const formTypes = ["bov", "buyer", "contact", "om"] as const;
export type FormType = (typeof formTypes)[number];

export type InquiryInput = {
  formType: FormType;
  name: string;
  email: string;
  phone: string;
  company: string;
  listingId: string;
  facilityName: string;
  city: string;
  state: string;
  units: string;
  rentableSquareFeet: string;
  markets: string;
  message: string;
};

export type InquiryRecord = InquiryInput & {
  id: string;
  createdAt: string;
  emailStatus: string;
};

function clip(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function parseInquiry(body: Record<string, unknown>): InquiryInput | { error: string } {
  const formType = clip(body.formType, 20) as FormType;
  if (!formTypes.includes(formType)) return { error: "Unknown form." };

  const name = clip(body.name, 120);
  const email = clip(body.email, 160).toLowerCase();
  if (name.length < 2) return { error: "Please enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email." };

  return {
    formType,
    name,
    email,
    phone: clip(body.phone, 40),
    company: clip(body.company, 120),
    listingId: clip(body.listingId, 80),
    facilityName: clip(body.facilityName, 160),
    city: clip(body.city, 80),
    state: clip(body.state, 40),
    units: clip(body.units, 20),
    rentableSquareFeet: clip(body.rentableSquareFeet, 20),
    markets: clip(body.markets, 240),
    message: clip(body.message, 4000),
  };
}

export async function saveInquiry(input: InquiryInput, emailStatus: string): Promise<void> {
  await sql(
    `insert into inquiries (
      form_type, name, email, phone, company, listing_id, facility_name, city, state,
      units, rentable_square_feet, markets, message, email_status
    ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
    [
      input.formType,
      input.name,
      input.email,
      input.phone,
      input.company,
      input.listingId,
      input.facilityName,
      input.city,
      input.state,
      input.units,
      input.rentableSquareFeet,
      input.markets,
      input.message,
      emailStatus,
    ],
  );
}

export async function updateInquiryEmailStatus(email: string, emailStatus: string): Promise<void> {
  await sql(
    `update inquiries set email_status = $2
     where id = (
       select id from inquiries where email = $1 order by created_at desc limit 1
     )`,
    [email, emailStatus],
  );
}

export async function listInquiries(): Promise<InquiryRecord[]> {
  const rows = await sql<{
    id: string | number;
    created_at: string | Date;
    form_type: FormType;
    name: string;
    email: string;
    phone: string | null;
    company: string | null;
    listing_id: string | null;
    facility_name: string | null;
    city: string | null;
    state: string | null;
    units: string | null;
    rentable_square_feet: string | null;
    markets: string | null;
    message: string | null;
    email_status: string;
  }>("select * from inquiries order by created_at desc limit 500");

  return rows.map((row) => ({
    id: String(row.id),
    createdAt: new Date(row.created_at).toISOString(),
    formType: row.form_type,
    name: row.name,
    email: row.email,
    phone: row.phone ?? "",
    company: row.company ?? "",
    listingId: row.listing_id ?? "",
    facilityName: row.facility_name ?? "",
    city: row.city ?? "",
    state: row.state ?? "",
    units: row.units ?? "",
    rentableSquareFeet: row.rentable_square_feet ?? "",
    markets: row.markets ?? "",
    message: row.message ?? "",
    emailStatus: row.email_status,
  }));
}

export async function notifyJon(input: InquiryInput): Promise<string> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const from = process.env.RESEND_FROM?.trim() ?? "";
  if (!apiKey || !from) return "stored";

  const subject = inquiryEmailSubject(input);
  const lines = [
    `Form: ${labelFor(input.formType)}`,
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone || "Not provided"}`,
    `Company: ${input.company || "Not provided"}`,
    `Listing: ${input.listingId || "Not provided"}`,
    `Facility: ${input.facilityName || "Not provided"}`,
    `City: ${input.city || "Not provided"}`,
    `State: ${input.state || "Not provided"}`,
    `Units: ${input.units || "Not provided"}`,
    `Rentable square feet: ${input.rentableSquareFeet || "Not provided"}`,
    `Markets: ${input.markets || "Not provided"}`,
    "",
    input.message || "No message provided.",
  ];

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: ["jfawley@oasis-cre.com"],
      reply_to: input.email,
      subject,
      text: lines.join("\n"),
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) return "stored_email_failed";
  return "emailed";
}

export function labelFor(formType: FormType): string {
  if (formType === "bov") return "Broker opinion of value request";
  if (formType === "buyer") return "Buyer list request";
  if (formType === "om") return "Offering memorandum request";
  return "Contact message";
}
