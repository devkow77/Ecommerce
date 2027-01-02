import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Row,
  Section,
  Text,
  pixelBasedPreset,
  Tailwind,
} from "react-email";
import type { OrderConfirmationInput } from "../types/order.types.js";

const formatMoney = (amount: number, currency: string) =>
  new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount / 100);

const OrderConfirmationEmail = ({
  orderNumber,
  customerName,
  customerEmail,
  customerPhone,
  shippingLines,
  items,
  shippingAmount,
  amountTotal,
  currency,
}: OrderConfirmationInput) => {
  return (
    <Html lang="en">
      <Head />
      <Tailwind config={{ presets: [pixelBasedPreset] }}>
        <Preview>
          Your Velora order {orderNumber} is confirmed.
        </Preview>
        <Body className="bg-[#f5f5f4] font-sans">
          <Container className="mx-auto my-8 max-w-140 overflow-hidden rounded-xl bg-white">
            <Section className="bg-[#1c1917] px-8 py-6">
              <Text className="m-0 text-xs font-semibold tracking-[0.2em] text-[#eab308] uppercase">
                Velora store
              </Text>
              <Heading className="mt-2 mb-0 text-2xl font-bold text-white">
                Payment received
              </Heading>
            </Section>

            <Section className="px-8 py-6">
              <Text className="mt-0 mb-4 text-sm leading-6 text-[#57534e]">
                Thank you for your order
                {customerName ? `, ${customerName}` : ""}. This is a demo
                payment, so no real money was charged.
              </Text>

              <Section className="rounded-lg bg-[#fafaf9] px-4 py-3">
                <Text className="my-1 text-sm text-[#1c1917]">
                  <strong>Order number:</strong> {orderNumber}
                </Text>
                <Text className="my-1 text-sm text-[#1c1917]">
                  <strong>Email:</strong> {customerEmail}
                </Text>
                <Text className="my-1 text-sm text-[#1c1917]">
                  <strong>Phone:</strong> {customerPhone || "Not provided"}
                </Text>
              </Section>

              <Hr className="my-6 border-[#e7e5e4]" />

              <Text className="mt-0 mb-3 text-xs font-semibold tracking-[0.16em] text-[#78716c] uppercase">
                Items
              </Text>

              {items.map((item) => (
                <Row key={`${item.name}-${item.sku}`} className="mb-4">
                  <Column className="w-18 align-top">
                    {item.imageUrl ? (
                      <Img
                        src={item.imageUrl}
                        alt={item.name}
                        width="64"
                        height="64"
                        className="rounded-md object-cover"
                      />
                    ) : (
                      <Section className="h-16 w-16 rounded-md bg-[#f5f5f4]" />
                    )}
                  </Column>
                  <Column className="align-top pl-3">
                    <Text className="m-0 text-sm font-semibold text-[#1c1917]">
                      {item.name}
                    </Text>
                    <Text className="mt-1 mb-0 text-xs text-[#78716c]">
                      {item.sku ? `SKU ${item.sku} · ` : ""}
                      Qty {item.quantity} ·{" "}
                      {formatMoney(item.unitAmount, currency)}
                    </Text>
                    <Text className="mt-1 mb-0 text-sm text-[#1c1917]">
                      {formatMoney(item.lineAmount, currency)}
                    </Text>
                  </Column>
                </Row>
              ))}

              <Hr className="my-6 border-[#e7e5e4]" />

              <Text className="mt-0 mb-2 text-xs font-semibold tracking-[0.16em] text-[#78716c] uppercase">
                Shipping address
              </Text>
              {shippingLines.length > 0 ? (
                shippingLines.map((line) => (
                  <Text key={line} className="my-0 text-sm leading-6 text-[#1c1917]">
                    {line}
                  </Text>
                ))
              ) : (
                <Text className="m-0 text-sm text-[#1c1917]">
                  Not provided
                </Text>
              )}

              <Hr className="my-6 border-[#e7e5e4]" />

              <Text className="mt-0 mb-1 text-right text-sm text-[#57534e]">
                Shipping{" "}
                {shippingAmount === 0
                  ? "Free"
                  : formatMoney(shippingAmount, currency)}
              </Text>
              <Text className="m-0 text-right text-base font-bold text-[#1c1917]">
                Total {formatMoney(amountTotal, currency)}
              </Text>
            </Section>

            <Section className="bg-[#fafaf9] px-8 py-4">
              <Text className="m-0 text-xs text-[#78716c]">
                Questions about this order? Reply to this email or write to
                velora@example.com.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

OrderConfirmationEmail.PreviewProps = {
  orderNumber: "VL-A1B2C3D4",
  customerName: "Anna Nowak",
  customerEmail: "anna@example.com",
  customerPhone: "+48 600 100 200",
  shippingLines: ["Anna Nowak", "Marszalkowska 140", "00-061 Warsaw", "PL"],
  items: [
    {
      name: "Black Jeans",
      sku: "NS-005",
      quantity: 2,
      unitAmount: 21999,
      lineAmount: 43998,
      imageUrl: "https://images.ctfassets.net/placeholder/black-jeans.jpg",
    },
  ],
  shippingAmount: 0,
  amountTotal: 43998,
  currency: "pln",
} satisfies OrderConfirmationInput;

export default OrderConfirmationEmail;
