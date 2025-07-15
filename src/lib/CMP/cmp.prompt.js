import Cookies from "js-cookie";

export const shouldPromptCMP = () => {
  return !Cookies.get("_ct");
};
