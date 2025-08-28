import { redirect } from "react-router-dom";
import { createContact } from "../Fundamental/React router tutorial/contact";

export const rootAction = async () => {
  const contacts = await createContact();
  return redirect(`/contacts/${contacts.id}/edit`);
};
