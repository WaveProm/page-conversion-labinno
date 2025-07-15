import jwt from "jsonwebtoken";
import { mapContract } from "@/lib/consentRecord";
import { supabase } from "@/lib/supabase/supabase.server";

const SECRET = process.env.JWT_SECRET;
const COOKIE_NAME = "_ct";
const COOKIE_AGE = 6 * 30 * 24 * 3600;
const POLICY_VERSION = "v0.0.1";

export const POST = async (req) => {
  const { consent_scope } = await req.json();

  const consentContract = mapContract(req, { consent_scope });
  consentContract.policy_version = POLICY_VERSION;

  const token = jwt.sign(consentContract, SECRET, {
    algorithm: "HS256",
    expiresIn: "24h",
    jwtid: consentContract.consent_id,
  });

  const { error } = await supabase.from("consent_records").insert({
    ...consentContract,
    token: token,
  });

  if (error) {
    console.error("Supabase insert error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const cookieValue = `${COOKIE_NAME}=${token}; Secure; SameSite=Strict; Priority=High ;Path=/; Max-Age=${COOKIE_AGE}`;

  const headers = new Headers({
    "Content-Type": "application/json",
    "Set-Cookie": cookieValue,
  });
  consent_scope;

  return new Response(null, { status: 204, headers });
};
