import {
  getIP,
  getUA,
  getUUID,
  getSourcePath,
  timestamp,
} from "@/lib/consentRecord";

export const mapContract = (req, contractData = {}) => {
  const rawScope = contractData.consent_scope || {};
  const consent_scope = {...rawScope}

  return {
    consent_id: getUUID(),
    user_ip: getIP(req),
    user_agent: getUA(req),
    timestamp: timestamp(),
    source_url: getSourcePath(req),
    consent_scope,
    cmp_version: "v0.0.1",
  };
};
