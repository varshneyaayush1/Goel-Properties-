# Goel Property Website

**Freehold flats,plots,kothi,floors & shops available in Rohini Sector 1 – 37, New Delhi**  fair deals by **Dheeraj Goel** & **Aayush Varshney**.

## Admin login

| Field | Value |
|-------|--------|
| **Admin URL** | http://localhost:5000/admin |
| **Admin ID** | `goeladmin` |
| **Password** | `Goel@Rohini2026` |

Change these in `server/.env` (`ADMIN_USERNAME`, `ADMIN_PASSWORD`).

## Features

- **Visitors**: Browse freehold flats (photos, video, price, description), save **favorites**
- **WhatsApp**: **One button only** — in the website footer
- **Admin**: Add/edit/delete properties with image & video upload

## Quick start

```powershell
cd goel-property\server
npm run dev
```

```powershell
cd goel-property\client
npm run dev
```

Open **http://localhost:5000**

## Configure WhatsApp (footer only)

Edit `server/.env`:

```env
WHATSAPP_NUMBER=9198123456789
```

Country code + number, no `+` or spaces.

## Admin: add a property

1. Login at `/admin` with credentials above
2. **+ Add Property**
3. Fill title, price, description, **Rohini sector** (e.g. 7, 22, 37)
4. Upload images/videos or paste URLs
5. Save
