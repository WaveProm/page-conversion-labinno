import { formatInTimeZone } from "date-fns-tz";

export const timestamp = () => {
  const date = new Date();
  return formatInTimeZone(date, "Europe/Paris", "dd-MM-yyyy HH:mm:ss zzz");
};
