<img width="1438" height="803" alt="Screenshot 2026-07-13 at 14 42 27" src="https://github.com/user-attachments/assets/857b41bc-7888-429b-9c8c-2c5907adf1c9" />
# PrimeEstate

A full-stack real estate web application for browsing, listing, and managing property listings.

## Tech Stack

**Frontend**
- React 19 + Vite
- React Router
- Axios
- Leaflet / React-Leaflet & Google Maps API (map views)
- Lucide React / React Icons

**Backend**
- Node.js + Express 5
- MongoDB + Mongoose
- JWT authentication
- Cloudinary (image storage) + Multer (uploads)
- Helmet, express-rate-limit, express-mongo-sanitize (security middleware)

## Project Structure

```
real-estate-website/
├── frontend/           # React + Vite client
│   └── src/
├── backend/            # Express API server
│   ├── config/         # Cloudinary and other service configs
│   ├── controllers/    # Request handlers
│   ├── middleware/     # Auth, rate limiting, error handling, uploads
│   ├── models/         # Mongoose schemas (User, Property, Favorite, Notification)
│   ├── routes/         # Express route definitions
│   ├── services/       # Business logic layer
│   └── utils/          # Shared helpers (ApiError, asyncHandler)
└── .gitignore
```

## Getting Started

### Prerequisites
- Node.js 18+
- A MongoDB connection string (local or MongoDB Atlas)
- A Cloudinary account (for image uploads)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env   # then fill in your actual values
npm run dev             # starts with nodemon
```

Required environment variables (see `backend/.env.example`):

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret for signing JWTs |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `FRONTEND_URL` | Frontend origin, used for CORS |

### Frontend Setup

```bash
cd frontend
npm install
npm run dev              # starts Vite dev server
```

## Security Notes

- Never commit `backend/.env` — it's excluded via `.gitignore`. Use `backend/.env.example` as the template.
- If any real credentials were ever committed or shared, rotate them (MongoDB user password, JWT secret, Cloudinary API secret) before deploying.

## License

Private project — all rights reserved.
