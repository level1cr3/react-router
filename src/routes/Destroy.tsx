import { redirect, type ActionFunctionArgs } from "react-router-dom";
import { deleteContact } from "../Fundamental/React router tutorial/contact";

export const destroyAction = async ({ params }: ActionFunctionArgs) => {
  throw new Error("oh dang!");

  if (typeof params.contactId === "string") {
    // await deleteContact(params.contactId);
    return redirect("/");
  }
};

const Destroy = () => {
  return <div>Destroy</div>;
};

export default Destroy;
