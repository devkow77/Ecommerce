import { Container } from "../components";

const ContactPage = () => {
  return (
    <main className="min-h-screen py-12">
      <Container className="max-w-3xl space-y-6">
        <p className="text-sm font-medium tracking-wider uppercase md:text-base">
          Contact
        </p>
        <h1 className="text-2xl font-bold md:text-4xl">Get in touch</h1>
        <div className="space-y-2 text-neutral-600">
          <p>Email: hello@store.example</p>
          <p>Phone: +48 000 000 000</p>
          <p>Hours: Monday to Friday, 9:00-17:00</p>
        </div>
      </Container>
    </main>
  );
};

export default ContactPage;
