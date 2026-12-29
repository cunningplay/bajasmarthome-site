# bajasmarthome.com

Waitlist page for Baja Smart Home's first installs in Tossá Residencial (Tijuana). One static page (`index.html`, Spanish
by default with an EN toggle), no prices. Hosted on GitHub Pages with the custom domain in `CNAME`.

`productos.html` is the coming-soon products page: what each product will do and outside pictures only (`assets/products/`,
computer renders), no prices. Its header, form and form script are copies of the ones in `index.html`, so change both together.
Its sign-ups go to the same Sheet, with "Productos:" at the start of **Intereses**.

## Sign-up form → Google Sheet

1. Create a Google Sheet (e.g. "Baja Smart Home · Registros").
2. Extensions → Apps Script → replace `Code.gs` with `apps-script/Code.gs` → Save.
3. Deploy → New deployment → Web app · Execute as **Me** · Who has access **Anyone** → Authorize → copy the `/exec` URL.
4. Put that URL in `FORM_ENDPOINT` near the bottom of `index.html`, commit, push (the same line is in `productos.html`).

Each sign-up becomes a row in the **Registros** tab and an email to the Sheet's owner (`NOTIFY` in `Code.gs`).
A hidden field drops bot submissions. If you change `Code.gs`, deploy a **new version** of the same deployment so the URL stays.

## Domain

- `bajasmarthome.com` (apex) → GitHub Pages A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  (AAAA optional: `2606:50c0:8000::153` … `8003::153`); `www` → CNAME `cunningplay.github.io`.
- `bajasmarthome.com.mx` → URL forwarding (301) to `https://bajasmarthome.com` at the registrar.
- Repo Settings → Pages → Custom domain `bajasmarthome.com` → Enforce HTTPS once the certificate is issued.
