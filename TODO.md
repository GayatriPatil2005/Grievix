# Grievix Backend TODO

## Completed Tasks
- [x] Verify axios instance sends Authorization header on all requests
- [x] Ensure student complaint creation POST request includes token
- [x] Confirm req.user is populated in authMiddleware
- [x] Fix Failed to fetch complaints without changing UI
- [x] Validate StudentDashboard and CreateComplaintPage API usage
- [x] Create .env file with MONGO_URI and JWT_SECRET
- [x] Enable password check in login
- [x] Add JWT expiry

## Expected Outcomes
- [ ] Student can create complaint without server error
- [ ] Student dashboard loads complaints successfully

## Next Steps
- Start backend server: cd backend && node server.js
- Start frontend: npm run dev
- Test login, create complaint, view dashboard
