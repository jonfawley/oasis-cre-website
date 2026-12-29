import type { InquiryInput } from "./inquiries";

const CLOSE_API = "https://api.close.com/api/v1/";
const STORM_EMAIL = "storm@oasis-cre.com";
const LEAD_OWNER_FIELD = "custom.cf_nUe4yevXy6gLlgdyeDzjlWj15vqQrJ7bcB92efTkIUs";

type CloseLead = {
  id: string;
  display_name?: string;
  description?: string;
  contacts?: Array<{
    id?: string;
    name?: string;
    emails?: Array<{ email?: string }>;
  }>;
  [key: string]: unknown;
};

export function inquiryTypeName(formType: InquiryInput["formType"]): "Sell" | "Buyer" | "Contact" {
  if (formType === "bov") return "Sell";
  if (formType === "buyer") return "Buyer";
  return "Contact";
}

export function inquiryEmailSubject(input: InquiryInput): string {
  return `Website inquiry: ${inquiryTypeName(input.formType)} - ${input.name}`;
}

function closeKey(): string {
  return process.env.CLOSE_API_KEY?.trim() ?? "";
}

function authHeader(apiKey: string): string {
  return `Basic ${Buffer.from(`${apiKey}:`).toString("base64")}`;
}

async function closeFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const apiKey = closeKey();
  const headers = new Headers(init.headers);
  headers.set("Authorization", authHeader(apiKey));
  if (init.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  return fetch(`${CLOSE_API}${path.replace(/^\//, "")}`, {
    ...init,
    headers,
    signal: AbortSignal.timeout(10000),
  });
}

async function closeJson<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await closeFetch(path, init);
  if (!response.ok) {
    throw new Error(`Close request failed (${response.status})`);
  }
  return (await response.json()) as T;
}

function leadSource(input: InquiryInput): string {
  return `Website Inquiry - ${inquiryTypeName(input.formType)}`;
}

function noteText(input: InquiryInput): string {
  return [
    `Form type: ${inquiryTypeName(input.formType)}`,
    `Lead source: ${leadSource(input)}`,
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
    `Message: ${input.message || "Not provided"}`,
  ].join("\n");
}

function contactPayload(input: InquiryInput) {
  const contact: Record<string, unknown> = {
    name: input.name,
    emails: [{ email: input.email, type: "office" }],
  };
  if (input.phone) contact.phones = [{ phone: input.phone, type: "office" }];
  if (input.company) contact.title = input.company;
  return contact;
}

function leadHasEmail(lead: CloseLead, email: string): boolean {
  return (lead.contacts ?? []).some((contact) =>
    (contact.emails ?? []).some((entry) => (entry.email ?? "").toLowerCase() === email),
  );
}

async function findLeadByEmail(email: string): Promise<CloseLead | null> {
  const query = encodeURIComponent(`email_address:"${email}"`);
  const listed = await closeJson<{ data?: CloseLead[] }>(`lead/?query=${query}&_limit=5`);
  const match = (listed.data ?? []).find((lead) => leadHasEmail(lead, email)) ?? listed.data?.[0];
  if (match?.id) {
    return closeJson<CloseLead>(`lead/${match.id}/`);
  }

  const searched = await closeJson<{ data?: Array<{ id: string; lead_id?: string }> }>("data/search/", {
    method: "POST",
    body: JSON.stringify({
      query: {
        type: "and",
        queries: [
          { type: "object_type", object_type: "contact" },
          {
            type: "has_related",
            this_object_type: "contact",
            related_object_type: "contact_email",
            related_query: {
              type: "field_condition",
              field: { type: "regular_field", object_type: "contact_email", field_name: "email" },
              condition: { type: "text", mode: "full_words", value: email },
            },
          },
        ],
      },
      _fields: { contact: ["id", "lead_id"] },
      _limit: 1,
    }),
  });
  const leadId = searched.data?.[0]?.lead_id;
  if (!leadId) return null;
  return closeJson<CloseLead>(`lead/${leadId}/`);
}

async function stormUserId(): Promise<string> {
  const users = await closeJson<{ data?: Array<{ id: string; email?: string }> }>("user/");
  const storm = (users.data ?? []).find((user) => (user.email ?? "").toLowerCase() === STORM_EMAIL);
  if (!storm?.id) throw new Error("Storm Smitherman user id was not found");
  return storm.id;
}

function existingOwnerId(lead: CloseLead): string {
  const owner = lead[LEAD_OWNER_FIELD];
  return typeof owner === "string" ? owner.trim() : "";
}

async function ensureContact(lead: CloseLead, input: InquiryInput): Promise<void> {
  if (leadHasEmail(lead, input.email)) return;
  await closeJson("contact/", {
    method: "POST",
    body: JSON.stringify({ lead_id: lead.id, ...contactPayload(input) }),
  });
}

async function setLeadSource(leadId: string, source: string, existingDescription: string | undefined): Promise<void> {
  const fields = await closeJson<{ data?: Array<{ id: string; name?: string }> }>("custom_field/lead/");
  const sourceField = (fields.data ?? []).find((field) => (field.name ?? "").toLowerCase() === "lead source");
  const body: Record<string, string> = {};
  if (sourceField?.id) body[`custom.${sourceField.id}`] = source;
  const description = (existingDescription ?? "").trim();
  if (!description) body.description = source;
  else if (!description.includes(source)) body.description = `${description}\n${source}`;
  if (Object.keys(body).length === 0) return;
  await closeJson(`lead/${leadId}/`, { method: "PUT", body: JSON.stringify(body) });
}

function todayInNewYork(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export async function syncInquiryToClose(input: InquiryInput): Promise<void> {
  if (!closeKey()) return;

  const source = leadSource(input);
  let lead = await findLeadByEmail(input.email);
  let ownerId = "";

  if (lead) {
    ownerId = existingOwnerId(lead);
    await ensureContact(lead, input);
    await setLeadSource(lead.id, source, lead.description);
  } else {
    const created = await closeJson<CloseLead>("lead/", {
      method: "POST",
      body: JSON.stringify({
        name: input.company || input.name,
        description: source,
        contacts: [contactPayload(input)],
      }),
    });
    lead = created;
    await setLeadSource(created.id, source, created.description);
  }

  await closeJson("activity/note/", {
    method: "POST",
    body: JSON.stringify({ lead_id: lead.id, note: noteText(input) }),
  });

  const assignedTo = ownerId || (await stormUserId());
  if (!ownerId) {
    await closeJson(`lead/${lead.id}/`, {
      method: "PUT",
      body: JSON.stringify({ [LEAD_OWNER_FIELD]: assignedTo }),
    }).catch(() => undefined);
  }

  await closeJson("task/", {
    method: "POST",
    body: JSON.stringify({
      lead_id: lead.id,
      assigned_to: assignedTo,
      text: `Call new website inquiry: ${input.name}`,
      date: todayInNewYork(),
      is_complete: false,
    }),
  });
}
