import {
  Outlet,
  useLoaderData,
  Form,
  NavLink,
  useNavigation,
  useSubmit,
} from "react-router-dom";
import type { rootLoader } from "./rootLoader";
import { useEffect } from "react";

const Root = () => {
  // const { contacts }: { contacts: Contact[] } = useLoaderData(); // this is not good because anytime rootloader return type changes we have to change type here as well.
  const { contacts, q }: Awaited<ReturnType<typeof rootLoader>> =
    useLoaderData(); // this type is better so it always enforces returned type from method rootloader.

  const navigation = useNavigation();
  const submit = useSubmit();

  const searching =
    navigation.location &&
    new URLSearchParams(navigation.location.search).has("q");

  useEffect(() => {
    const input = document.querySelector<HTMLInputElement>("#q");

    if (input) {
      input.value = q ?? "";
    }
  }, [q]);

  return (
    <>
      <div id="sidebar">
        <h1>React Router Contacts</h1>
        <div>
          <Form id="search-form" role="search">
            <input
              id="q"
              className={searching ? "loading" : ""}
              aria-label="Search contacts"
              placeholder="Search"
              type="search"
              name="q"
              defaultValue={q}
              onChange={(event) => {
                const isFirstSearch = q == null; // if query is null or undefined this is firstSearch.
                submit(event.currentTarget.form, { replace: !isFirstSearch }); // if not first search replace it: look react router tutorial
              }}
            />
            <div id="search-spinner" aria-hidden hidden={!searching} />
            <div className="sr-only" aria-live="polite"></div>
          </Form>
          <Form method="post">
            <button type="submit">New</button>
          </Form>
        </div>
        <nav>
          {contacts.length ? (
            <ul>
              {contacts.map((contact) => (
                <li key={contact.id}>
                  <NavLink
                    to={`contacts/${contact.id}`}
                    className={({ isActive, isPending }) => {
                      if (isActive) return "active";
                      if (isPending) return "pending";
                      return "";
                    }}
                  >
                    {contact.first} {contact.last}{" "}
                    {contact.favorite && <span>*</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          ) : (
            <p>No contacts</p>
          )}
        </nav>
      </div>
      <div
        id="detail"
        className={navigation.state === "loading" ? "loading" : ""}
      >
        <Outlet />
      </div>
    </>
  );
};

export default Root;

// we use <Outlet />  to render child routes.
