import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
  pixelBasedPreset,
  Tailwind,
} from "react-email";
import {
  CONTACT_TOPICS,
  type ContactMessageInput,
} from "../types/contact.types.js";

const ContactMessageEmail = ({
  name,
  email,
  phone,
  topic,
  orderNumber,
  message,
}: ContactMessageInput) => {
  const topicLabel = CONTACT_TOPICS[topic];

  return (
    <Html lang="en">
      <Head />
      <Tailwind config={{ presets: [pixelBasedPreset] }}>
        <Preview>
          New Velora message from {name}: {topicLabel}
        </Preview>
        <Body className="bg-[#f5f5f4] font-sans">
          <Container className="mx-auto my-8 max-w-140 overflow-hidden rounded-xl bg-white">
            <Section className="bg-[#1c1917] px-8 py-6">
              <Text className="m-0 text-xs font-semibold tracking-[0.2em] text-[#eab308] uppercase">
                Velora store
              </Text>
              <Heading className="mt-2 mb-0 text-2xl font-bold text-white">
                New contact message
              </Heading>
            </Section>

            <Section className="px-8 py-6">
              <Text className="mt-0 mb-4 text-sm text-[#57534e]">
                A customer sent a message from the contact form.
              </Text>

              <Section className="rounded-lg bg-[#fafaf9] px-4 py-3">
                <Text className="my-1 text-sm text-[#1c1917]">
                  <strong>Name:</strong> {name}
                </Text>
                <Text className="my-1 text-sm text-[#1c1917]">
                  <strong>Email:</strong> {email}
                </Text>
                <Text className="my-1 text-sm text-[#1c1917]">
                  <strong>Phone:</strong> {phone || "Not provided"}
                </Text>
                <Text className="my-1 text-sm text-[#1c1917]">
                  <strong>Topic:</strong> {topicLabel}
                </Text>
                <Text className="my-1 text-sm text-[#1c1917]">
                  <strong>Order number:</strong> {orderNumber || "Not provided"}
                </Text>
              </Section>

              <Hr className="my-6 border-[#e7e5e4]" />

              <Text className="mt-0 mb-2 text-xs font-semibold tracking-[0.16em] text-[#78716c] uppercase">
                Message
              </Text>
              <Text className="m-0 text-sm leading-6 whitespace-pre-wrap text-[#1c1917]">
                {message}
              </Text>
            </Section>

            <Section className="bg-[#fafaf9] px-8 py-4">
              <Text className="m-0 text-xs text-[#78716c]">
                Reply directly to this email to answer {name}.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

ContactMessageEmail.PreviewProps = {
  name: "Anna Nowak",
  email: "anna@example.com",
  phone: "+48 600 100 200",
  topic: "product",
  orderNumber: "VL-2048",
  message: "I would like to know if the hoodie is true to size.",
} satisfies ContactMessageInput;

export default ContactMessageEmail;
