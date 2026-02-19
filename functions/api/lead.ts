interface Env {
  GHL_WEBHOOK_URL: string;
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

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  try {
    const body = await context.request.json();
    const result = validateLead(body);

    if (!result.valid) {
      return new Response(JSON.stringify({ error: result.error }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const webhookUrl = context.env.GHL_WEBHOOK_URL;
    if (!webhookUrl) {
      return new Response(
        JSON.stringify({ error: "Webhook not configured" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const ghlPayload = {
      firstName: result.data.name.split(" ")[0],
      lastName: result.data.name.split(" ").slice(1).join(" "),
      email: result.data.email,
      phone: result.data.phone,
      companyName: result.data.company,
      source: "Landing Page IntegraERP",
    };

    const ghlResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ghlPayload),
    });

    if (!ghlResponse.ok) {
      return new Response(
        JSON.stringify({ error: "Failed to submit lead" }),
        { status: 502, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: "Lead submitted successfully" }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch {
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
};
