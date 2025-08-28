import { getContacts } from "../Fundamental/React router tutorial/contact";
import type { LoaderFunctionArgs } from "react-router-dom";

export const rootLoader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const q = url.searchParams.get("q") ?? undefined;
  const contacts = await getContacts(q);
  return { contacts, q };
};
