# Invoice Generator Web App

A simple client-side invoice generator built with HTML, CSS, and JavaScript.

## Features

- Add invoice details and line items
- Calculate subtotal, tax, and total automatically
- Live invoice preview
- Print or export to PDF using the browser print dialog

## Usage

1. Open `index.html` in your browser.
2. Enter company, client, and invoice details.
3. Add line items and update quantities/prices.
4. Click `Print / Export PDF` to save or print the invoice.

## Docker Usage

### Build image

```bash
docker build -t invoice-app .
```

### Run container

```bash
docker run -d -p 8080:80 --name invoice-app invoice-app
```

Open `http://localhost:8080` in your browser.

### Using docker-compose

```bash
docker compose up --build
```

This exposes the app at `http://localhost:8080`.

## Portable Bundle

Run `package.bat` on Windows to create `invoice-app-bundle.zip`.

The bundle includes:

- `index.html`
- `styles.css`
- `script.js`
- `README.md`
- `Dockerfile`
- `docker-compose.yml`
