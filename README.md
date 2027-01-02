# Velora

Sklep z codzienną odzieżą. Katalog produktów pochodzi z Contentful, koszyk działa w przeglądarce, a płatność demo idzie przez Stripe Checkout. Po udanej płatności klient dostaje e-mail z potwierdzeniem zamówienia.

Projekt jest edukacyjny. Płatności działają wyłącznie w trybie testowym Stripe. Prawdziwe pieniądze nie są pobierane.

## Funkcje

- strona główna z wyróżnionymi produktami i kategoriami
- katalog z sortowaniem po cenie i przełączaniem siatki
- koszyk z ilością, ulubione oraz przewodnik rozmiarów
- darmowa dostawa od **200 zł**, poniżej tej kwoty **14,99 zł**
- Stripe Checkout w PLN z adresem dostawy w Polsce
- formularz kontaktowy z mapą sklepu
- e-maile: wiadomość z formularza i potwierdzenie zamówienia

## Stack

| Warstwa | Technologie |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Zustand |
| Backend | Express 5, TypeScript |
| Katalog | Contentful |
| Płatności | Stripe Checkout (sandbox) |
| E-mail | Resend + React Email |

## Struktura

```text
Ecommerce/
├── frontend/          # sklep w przeglądarce, http://localhost:5173
├── backend/           # API, http://localhost:4000
└── README.md
```

## Wymagania

- Node.js 20+
- konto Contentful z typami `product` i `category`
- konto Stripe w trybie testowym
- konto Resend

## Uruchomienie

Zainstaluj zależności w obu folderach:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Skopiuj pliki środowiskowe i uzupełnij klucze. Nie commituj `.env` ani `.env.local`.

```bash
# backend
copy .env.example .env

# frontend
copy .env.example .env.local
```

Na macOS i Linuxu użyj `cp` zamiast `copy`.

Uruchom backend i frontend w dwóch terminalach:

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Sklep: [http://localhost:5173](http://localhost:5173)  
API: [http://localhost:4000/api/health](http://localhost:4000/api/health)

## Zmienne środowiskowe

### Backend `backend/.env`

| Zmienna | Opis |
| --- | --- |
| `PORT` | Port API, domyślnie `4000` |
| `CLIENT_ORIGIN` | Adres frontendu, np. `http://localhost:5173` |
| `RESEND_API_KEY` | Klucz Resend |
| `CONTACT_TO_EMAIL` | Skrzynka, na którą trafiają wiadomości z formularza |
| `CONTACT_FROM_EMAIL` | Nadawca, np. `Velora <onboarding@resend.dev>` |
| `STRIPE_SECRET_KEY` | Sekretny klucz testowy `sk_test_...` |
| `STRIPE_PUBLISHABLE_KEY` | Klucz publiczny testowy `pk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | Sekret webhooka, opcjonalny lokalnie |
| `CONTENTFUL_SPACE_ID` | ID space w Contentful |
| `CONTENTFUL_ACCESS_TOKEN` | Token Content Delivery API |
| `CONTENTFUL_ENVIRONMENT` | Środowisko, zwykle `master` |

Ceny przy płatności są pobierane po stronie serwera z Contentful. Frontend nie wysyła kwot do Stripe.

### Frontend `frontend/.env.local`

| Zmienna | Opis |
| --- | --- |
| `VITE_API_URL` | Adres backendu, np. `http://localhost:4000` |
| `VITE_CONTENTFUL_SPACE_ID` | ID space w Contentful |
| `VITE_CONTENTFUL_ACCESS_TOKEN` | Token Content Delivery API |
| `VITE_CONTENTFUL_ENVIRONMENT` | Środowisko, zwykle `master` |

Klucz sekretny Stripe i klucz Resend zostają tylko w backendzie.

## Płatność testowa

Sklep korzysta z **Stripe Checkout w trybie sandbox**. Używaj wyłącznie kluczy `sk_test_` / `pk_test_` i danych testowych. Nie wpisuj prawdziwej karty.

### Żeby płatność przeszła

1. Dodaj produkty do koszyka i kliknij **Go to payment**.
2. W Stripe Checkout uzupełnij e-mail, telefon i polski adres dostawy.
3. Wybierz kartę i wpisz:

| Pole | Wartość |
| --- | --- |
| Numer karty | `4242 4242 4242 4242` |
| Data ważności | dowolna data w przyszłości, np. `12/34` |
| CVC | dowolne 3 cyfry, np. `123` |
| Imię i nazwisko | dowolne |
| Kod pocztowy | dowolny, np. `00-061` |

Po udanej płatności wrócisz na `/checkout/success` z komunikatem **Payment received**. Koszyk zostanie wyczyszczony.

### Inne karty testowe

| Scenariusz | Numer karty |
| --- | --- |
| Płatność odrzucona | `4000 0000 0000 0002` |
| Brak środków | `4000 0000 0000 9995` |
| Wymagane 3D Secure | `4000 0027 6000 3184` |

Przy karcie 3D Secure Stripe pokaże testowe okno autoryzacji. Wybierz **Complete**, żeby płatność przeszła.

### BLIK

Jeśli w Checkout pojawi się BLIK, w trybie testowym wpisz dowolny 6-cyfrowy kod, np. `123456`.

Pełna lista danych testowych: [Stripe testing](https://docs.stripe.com/testing).

## Dostawa

| Wartość koszyka | Dostawa |
| --- | --- |
| poniżej 200 zł | 14,99 zł |
| od 200 zł | za darmo |

Kwota jest liczona na backendzie i doliczana w Stripe Checkout.

## E-maile

Formularz kontaktowy wysyła wiadomość przez Resend. Po opłaconym zamówieniu sklep wysyła potwierdzenie z listą produktów, zdjęciami, dostawą i sumą.

W trybie testowym Resend (`onboarding@resend.dev`) wiadomość dochodzi tylko na adres konta Resend, dopóki nie zweryfikujesz własnej domeny. Przy teście płatności wpisz w Stripe Checkout ten sam e-mail, którego używasz w Resend.

Lokalnie potwierdzenie zamówienia jest wysyłane po powrocie na stronę sukcesu. Webhook Stripe (`POST /api/webhooks/stripe`) zadziała, gdy ustawisz `STRIPE_WEBHOOK_SECRET`.

Podgląd szablonów:

```bash
cd backend
npm run email:dev
```

## Strony

| Ścieżka | Opis |
| --- | --- |
| `/` | Strona główna |
| `/products` | Katalog |
| `/new` | Nowości |
| `/favorites` | Ulubione |
| `/about` | O sklepie |
| `/contact` | Kontakt i mapa |
| `/size-guide` | Tabela rozmiarów |
| `/checkout/success` | Płatność przyjęta |
| `/checkout/cancel` | Płatność anulowana |

## API

| Metoda | Endpoint | Opis |
| --- | --- | --- |
| `GET` | `/api/health` | Status API |
| `POST` | `/api/contact` | Wiadomość z formularza |
| `POST` | `/api/checkout` | Utworzenie sesji Stripe Checkout |
| `GET` | `/api/checkout/session/:id` | Status płatności i wysyłka potwierdzenia |
| `POST` | `/api/webhooks/stripe` | Webhook Stripe |

## Contentful

Produkty i kategorie są w Contentful, nie w kodzie sklepu.

**Product:** `name`, `slug`, `description`, `price`, `images`, `category`, `featured`, `sku`  
**Category:** `name`, `slug`

Cena produktu jest liczbą w złotych, np. `89.99`.

## Licencja i przeznaczenie

Sklep służy do nauki. Dane sklepu, mapa i płatności są demonstracyjne.
