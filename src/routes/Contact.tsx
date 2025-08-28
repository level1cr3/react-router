import {
  Form,
  useFetcher,
  useLoaderData,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from "react-router-dom";
import {
  getContact,
  updateContact,
} from "../Fundamental/React router tutorial/contact";

export const contactLoader = async ({ params }: LoaderFunctionArgs) => {
  if (!params.contactId)
    throw new Response("Contact Id is required", { status: 400 });

  const contact = await getContact(params.contactId);
  if (!contact) {
    throw new Response("", {
      status: 404,
      statusText: "Not Found",
    });
  }
  return { contact };
};

function Contact() {
  const { contact }: Awaited<ReturnType<typeof contactLoader>> =
    useLoaderData();

  if (!contact) {
    return <div>Not found</div>;
  }

  return (
    <div id="contact">
      <div>
        <img
          key={contact.avatar}
          src={
            contact.avatar ||
            `https://robohash.org/${contact.id}.png?size=200x200`
          }
        />
      </div>

      <div>
        <h1>
          {contact.first || contact.last ? (
            <>
              {contact.first} {contact.last}
            </>
          ) : (
            <i>No Name</i>
          )}{" "}
          <Favorite favorite={contact.favorite} />
        </h1>

        {contact.twitter && (
          <p>
            <a target="_blank" href={`https://twitter.com/${contact.twitter}`}>
              {contact.twitter}
            </a>
          </p>
        )}

        {contact.notes && <p>{contact.notes}</p>}

        <div>
          <Form action="edit">
            <button type="submit">Edit</button>
          </Form>
          <Form
            method="post"
            action="destroy" // this action here will act as the relative url
            onSubmit={(event) => {
              if (!confirm("Please confirm you want to delete this record.")) {
                event.preventDefault();
              }
            }}
          >
            <button type="submit">Delete</button>
          </Form>
        </div>
      </div>
    </div>
  );
}

export const contactAction = async ({
  request,
  params,
}: ActionFunctionArgs) => {
  const formData = await request.formData();

  if (params.contactId) {
    return updateContact(params.contactId, {
      favorite: formData.get("favorite") === "true",
    });
  }
};

function Favorite({ favorite }: { favorite: boolean | undefined }) {
  const fetcher = useFetcher();

  const fav = fetcher.formData
    ? fetcher.formData.get("favorite") === "true"
    : favorite;

  return (
    <fetcher.Form method="post">
      <button
        name="favorite"
        value={fav ? "false" : "true"}
        aria-label={fav ? "Remove from favorites" : "Add to favorites"}
      >
        {fav ? "★" : "☆"}
      </button>
    </fetcher.Form>
  );
}

export default Contact;
