import { Fragment } from "react";
import Head from "next/head";

import ContactForm from "../components/contact/contact-form";

const ContactPage = () => {
  return (
    <Fragment>
      <Head>
        <title>Contact Me</title>
        <meta name="description" content="send me your messages!" />
      </Head>
      <ContactForm />
    </Fragment>
  );
};

export default ContactPage;

//purpose of using meta tag in head is to provide information about the webpage to the browser and search engines. It can include details such as the page description, keywords, author, and viewport settings. This information helps improve SEO (Search Engine Optimization) and ensures that the webpage is displayed correctly on different devices.

// In the ContactForm component, the messageSubmitHandler function is responsible for handling the form submission. It sends a POST request to the /api/contact endpoint with the entered name, email, and message. If the request is successful, it sets a success notification. If there is an error, it sets an error notification with the appropriate message. The notification is then displayed to the user based on the status of the request.
