# Oasis Investment Sales

Public website for Oasis Investment Sales, a nationwide self-storage investment sales brokerage.

## Add or update a listing

Edit `data/listings.json`. Each listing is one object with:

- `id`: URL slug, lowercase words joined by hyphens
- `name`
- `city`
- `state`
- `address`: optional full street address, shown instead of city and state when present
- `price`: a price, `Call for Offers`, or `Confidential` for a closed listing
- `propertyType`: optional type label, such as `Office park / flex`
- `units`: self-storage unit count, when the listing is a storage facility
- `rentableSquareFeet`: self-storage rentable area, when the listing is a storage facility
- `buildingSquareFeet`: building size, when the listing is not measured in storage units
- `description`
- `photo`: path under `public/`, for example `/listings/lawson.jpg`
- `omRequestLink`: offering memorandum URL, or an empty string
- `omRequestHref`: optional internal path for a request button when no memorandum file is posted, such as `/contact`
- `status`: `new`, `active`, or `closed`. `new` shows a New Listing badge, `active` is an open listing without that badge, and `closed` shows a Closed badge.
- `contacts`: name and email, plus optional title and phone

To mark a listing closed, change `status` to `closed` and set `price` to `Confidential`. Closed cards show Confidential instead of a sale price. Add a new object to add a listing. Put the photo in `public/listings/` first.

## Form submissions

Buyer, seller, contact, and listing forms are stored in the site database. Open `/admin/submissions` to review them.

If `RESEND_API_KEY` and `RESEND_FROM` are set, each submission is also emailed to jfawley@oasis-cre.com.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```
