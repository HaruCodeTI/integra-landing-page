import type { EventContext } from "@cloudflare/workers-types";

interface Env {
  GHL_API_TOKEN: string;
  GHL_LOCATION_ID: string;
  GHL_PIPELINE_ID: string;
  GHL_STAGE_ID: string;
}

interface LeadData {
  name: string;
  email: string;
  phone: string;
  company: string;
}

const brPhoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;

function validateLead(data: unknown): { valid: true; data: LeadData } | { valid: false; error: string } {
  if (!data || typeof data !== "object") {
    return { valid: false, error: "Invalid request body" };
  }

  const { name, email, phone, company } = data as Record<string, unknown>;

  if (typeof name !== "string" || name.length < 2) {
    return { valid: false, error: "Nome inválido" };
  }
  if (typeof email !== "string" || !email.includes("@")) {
    return { valid: false, error: "E-mail inválido" };
  }
  if (typeof phone !== "string" || !brPhoneRegex.test(phone)) {
    return { valid: false, error: "Telefone inválido" };
  }
  if (typeof company !== "string" || company.length < 2) {
    return { valid: false, error: "Empresa inválida" };
  }

  return { valid: true, data: { name, email, phone, company } };
}

export const onRequestPost = async (context: EventContext<Env, any, Record<string, unknown>>) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  try {
    const body = await context.request.json();
    const result = validateLead(body);

    if (!result.valid) {
      return new Response(JSON.stringify({ error: (result as { valid: false, error: string }).error }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const {
      GHL_API_TOKEN,
      GHL_LOCATION_ID,
      GHL_PIPELINE_ID,
      GHL_STAGE_ID,
    } = context.env;

    if (!GHL_API_TOKEN || !GHL_LOCATION_ID || !GHL_PIPELINE_ID || !GHL_STAGE_ID) {
      return new Response(
        JSON.stringify({ error: "GHL variables not configured" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const headers = {
      Authorization: `Bearer ${GHL_API_TOKEN}`,
      Version: "2021-07-28",
      "Content-Type": "application/json",
    };

    const nameParts = result.data.name.trim().split(" ");
    const firstName = nameParts[0];
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "";

    const upsertPayload = {
      firstName,
      lastName,
      email: result.data.email,
      phone: result.data.phone,
      companyName: result.data.company,
      tags: ["lead_integra_erp"],
      source: "Landing Page IntegraERP",
      locationId: GHL_LOCATION_ID,
    };

    const upsertResponse = await fetch("https://services.leadconnectorhq.com/contacts/upsert", {
      method: "POST",
      headers,
      body: JSON.stringify(upsertPayload),
    });

    if (!upsertResponse.ok) {
      const errorText = await upsertResponse.text();
      console.error("GHL Upsert Error:", errorText);
      return new Response(
        JSON.stringify({ error: "Failed to submit lead (Upsert)" }),
        { status: 502, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const upsertData = await upsertResponse.json() as any;
    const contactId = upsertData.contact?.id || upsertData.id; // Tenta variações comuns caso doc GHL seja flexível

    if (!contactId) {
      return new Response(
        JSON.stringify({ error: "Failed to retrieve contact ID from Upsert" }),
        { status: 502, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const oppPayload = {
      pipelineId: GHL_PIPELINE_ID,
      locationId: GHL_LOCATION_ID,
      contactId: contactId,
      name: `Lead - ${result.data.company}`,
      status: "open",
    };

    const oppResponse = await fetch("https://services.leadconnectorhq.com/opportunities/", {
      method: "POST",
      headers,
      body: JSON.stringify(oppPayload),
    });

    if (!oppResponse.ok) {
      const errorText = await oppResponse.text();
      console.error("GHL Opportunity Error:", errorText);
      return new Response(
        JSON.stringify({ error: "Failed to create opportunity" }),
        { status: 502, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: "Lead submitted and opportunity created successfully" }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (err) {
    console.error("Internal Error:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

export const onRequestOptions = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};
