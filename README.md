# TripSphere — Travel Search, Hotel Inventory & Reservation Platform (No Docker Required)

## Quick Start (Zero Setup!)
1. Extract this zip file.
2. Open the **`frontend/index.html`** file directly in Chrome, Edge, or any browser.
3. Everything works immediately:
   - Search hotels by city/name, filter by category, sort by price/rating
   - **Sign In / Create Account / Log out** (with validation & session persistence)
   - View room options, calculate live **GST & extra guest pricing**
   - Book rooms in sandbox, view **My Trips**, and **Cancel & Refund**
   - **Property Manager Portal** to update room prices & live availability

### Demo Accounts
- **Traveler:** `traveler@tripsphere.in` / `Travel@123`
- **Property Manager:** `manager@tripsphere.in` / `Manager@123`

## Optional: Run the Express Backend API (No Docker)
If you also want to run the Node.js REST API locally:
```bash
cd backend
npm install
npm start
```
The API will start on `http://localhost:5000`.
