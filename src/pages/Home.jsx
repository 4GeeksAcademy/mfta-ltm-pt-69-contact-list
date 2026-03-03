import { useEffect } from "react";
import ContactCard from "../components/ContactCard.jsx";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    // Simulate fetching contacts from an API
    const fetchContacts = async () => {
      const response = await fetch(
        "https://playground.4geeks.com/contact/agendas/tester25/contacts",
      );
      const data = await response.json();
      dispatch({ type: "set_contacts", payload: data.contacts });
    };
	fetchContacts();
  }, []);

  return (
    <div className="text-center mt-5">
      <h1>Contact List</h1>
      <div className="row d-flex justify-content-center mt-4">
        {store.contacts && store.contacts.length === 0 && (
          <div className="col-12 col-md-6">
            <p>No contacts available.</p>
          </div>
        )}

        {store.contacts && store.contacts.length > 0 && (
          <ul className="list-unstyled col-12 col-md-6">
            {store.contacts.map((contact, index) => (
              <li key={index}>
                <ContactCard contact={contact} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
