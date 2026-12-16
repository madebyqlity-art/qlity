# QLITY — Privacy QA + calendar shop

Static QLITY storefront. The public checkout currently supports an in-browser order review only. There is no backend, order submission, payment processing, or email sending.

## Run locally

Double-click `Start.command`, or run `python3 dev-server.py`. The server binds to 127.0.0.1 and starts on port 8765 (or the next free port through 8785). Keep its terminal open.

- Shop: http://localhost:8765/#shop
- WANDERLUST: http://localhost:8765/#kalendar-wanderlust
- SERENITY: http://localhost:8765/#kalendar-serenity
- Checkout: http://localhost:8765/#narudzba (add an item first)
- Cookie QA/reset: http://localhost:8765/?cookie-preview=1&reset=1

Both calendars require Bosanski or Hrvatski selection. Cart lines are keyed by product and language, with whole quantities 1–999. Product IDs, languages and quantities persist in `qlity-korpa`. Legacy service cart entries without a language are ignored rather than assigning a language without consent. Old product URLs still resolve to the corresponding calendar. Images, descriptions and detail structure are retained pending final content.

## Business configuration

Edit `commerce-config.js`:

- `products.wanderlust.price`: 45 KM (approved).
- `products.serenity.price`: 45 KM (approved).
- `delivery.price`: 10 KM **test value**; included in totals.
- Product prices are approved; the delivery `temporary` flag remains true until the fee is confirmed.
- `delivery.provider` and `delivery.estimate`: null until confirmed.
- `bank.recipient`, `address`, `name`, `account`, `purpose`: null until confirmed.

Missing business details are displayed as unconfirmed placeholders. Do not pay using this prototype. Bank details and amount have copy buttons when available. Bank-transfer orders remain unpaid pending verification. No card payment or pickup option exists.

Checkout enables “Potvrdi narudžbu” when required fields are valid, then shows an in-memory sample confirmation for the chosen payment method. The confirmation retains the original customer-facing headings and payment-specific copy; the sample badge is omitted. Bank transfer information appears only on the bank confirmation screen; incomplete account details are marked as unavailable. After valid confirmation, an in-memory snapshot retains the items and totals; the cart and checkout draft are cleared. Delivery details are cleared on reload; no personal checkout data or marketing choice is saved or sent. Calendar prices are 45 KM each; the delivery fee is still a test value. Business quantity discounts are offered by arrangement, not calculated automatically by the public cart. A future backend must validate prices, inventory, payment and order references independently.

The cookie preview remains isolated by the local server's injection marker. Real tracking is disabled in preview; regular view has no optional providers. Preview choices use `qlity-dev-consent-v1`, separate from real consent. Legal documents remain draft content with unconfirmed business details explicitly marked.

## Verification

From this directory:

```sh
node tests/consent-unit.cjs
node tests/checkout-unit.cjs
node tests/catalogue-unit.cjs
QLITY_BROWSER_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' node tests/browser-e2e.cjs
QLITY_BROWSER_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' node tests/commerce-e2e.cjs
```

The browser path is optional when Playwright's default Chromium is installed. Browser suites require the local server. Commerce QA covers variants, quantities, persistence, invalid input, cart/checkout updates, price configuration, delivery-inclusive totals, both payment methods, copy controls, review-only checkout, privacy links, no external/write requests, and 320/390/768/1440 px layouts. Cookie QA covers preview/reset, reject/accept, saved preferences, keyboard focus and legal pages.

## Purchase UX update

Shop and related-product cards show an image, name, available languages, price, and short description. Language and quantity controls remain on details pages, with Bosanski selected by default. The review button is disabled until all required fields are valid. The checkout has no order backend. Payment instructions use per-field copy icons; unavailable values show a dash. Company footer details were supplied by the owner. Run `node tests/shop-ux-e2e.cjs` for the discovery-card and responsive-layout regression checks.

## Checkout buyer and delivery fields

Checkout defaults to Fizičko lice and payment on delivery. Pravno lice adds company name and JIB (required), optional VAT number, and bank transfer as the second payment option. Switching to Fizičko lice resets the payment to cash on delivery. Ordering is restricted to Bosnia and Herzegovina. The phone uses the standard input without a calling-code selector; local numbers are normalized with +387 and both addresses use a fixed Bosnia and Herzegovina country value. The same-delivery checkbox defaults to checked, and unchecking it reveals a separate required recipient/address form. Hidden fields are disabled and excluded from validation and submitted form data. Buyer and delivery details remain in memory only, as before.
