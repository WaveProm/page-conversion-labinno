import Imperator from "@/lib/tracker/Imperator";
import { getOrCreateUUID } from "@/lib/tracker/uuidManager";

let tracker = null;

if (typeof window !== "undefined") {
  const uuid = getOrCreateUUID();
  tracker = new Imperator(uuid);
}

export { tracker };
