# Quick Start Guide

Get NxtWave Instructor Operations running in under 5 minutes!

## Prerequisites
- Node.js 18+ ([Download](https://nodejs.org))
- npm or pnpm (comes with Node.js)

## Step 1: Download Project
\`\`\`bash
# Option A: Download ZIP and extract
# Visit: GitHub repository → Code → Download ZIP
# Extract folder

# Option B: Clone with Git
git clone https://github.com/yourusername/nxtwave-instructor-ops.git
cd nxtwave-instructor-ops
\`\`\`

## Step 2: Install Dependencies
\`\`\`bash
npm install
# or
pnpm install
\`\`\`

## Step 3: Start Development Server
\`\`\`bash
npm run dev
# or
pnpm dev
\`\`\`

**Output:**
\`\`\`
> Ready in 1.2s
> Local:        http://localhost:3000
\`\`\`

## Step 4: Open in Browser
Click link or visit: **http://localhost:3000**

## Step 5: Login
\`\`\`
Email: demo@nxtwave.com
Password: password
\`\`\`

## Done! 🎉
You're now running NxtWave Instructor Operations locally!

---

## Next Steps

### Explore Features
- **Subjects**: Create and manage teaching subjects
- **Demo Bookings**: Schedule demo sessions
- **Attendance**: Mark student attendance
- **Reports**: View AI-powered analytics
- **Rooms**: Track room utilization

### Deploy to Production
\`\`\`bash
# Build for production
npm run build

# Start production server
npm run start
\`\`\`

Then push to Vercel for free hosting (see SETUP_GUIDE.md)

### Customize
- Edit components in `components/`
- Modify styles in `app/globals.css`
- Add features to specific pages

---

## Commands Reference

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Check code quality |

---

## Troubleshooting

**Port 3000 already in use?**
\`\`\`bash
npm run dev -- -p 3001
\`\`\`

**Dependencies not installing?**
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

**Page not loading?**
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear localStorage: Open DevTools (F12) → Console → `localStorage.clear()`

**More help?** See TROUBLESHOOTING.md

---

## Need Hosting?

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repo
5. Click Deploy ✓

### Deploy Elsewhere
- **Netlify**: `npm run build` → Deploy `.next` folder
- **AWS**: Use Amplify for automatic deployment
- **DigitalOcean**: Docker container with Node.js

---

## Demo Features to Try

1. **Create a Subject**
   - Go to Subjects
   - Click "Add New Subject"
   - Fill form and save

2. **Schedule a Demo**
   - Go to Demo Bookings
   - Click "New Booking"
   - Select subject and time
   - AI will recommend optimal time!

3. **Track Attendance**
   - Go to Attendance
   - Select date
   - Check students present/absent
   - Get AI insights

4. **View Reports**
   - Go to Reports
   - See statistics
   - AI generates recommendations

5. **Get AI Insights**
   - Click "Analyze Patterns" on any page
   - AI provides recommendations

---

## API Testing

Test AI APIs directly:

\`\`\`bash
curl -X POST http://localhost:3000/api/analyze-attendance \
  -H "Content-Type: application/json" \
  -d '{
    "attendance": [{"date": "2025-01-15", "count": 45, "total": 50}],
    "studentName": "John Doe"
  }'
\`\`\`

See API_DOCUMENTATION.md for all endpoints.

---

## File Structure
\`\`\`
nxtwave-instructor-ops/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   └── api/               # API routes
├── components/            # React components
│   ├── dashboard.tsx      # Main dashboard
│   ├── login-page.tsx     # Login page
│   └── [other modules]
├── public/                # Static assets
├── package.json           # Dependencies
└── README.md              # Full documentation
\`\`\`

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `F12` | Open Developer Tools |
| `Ctrl+Shift+R` | Hard refresh (clear cache) |
| `Ctrl+K` | Search/command palette (if implemented) |

---

## Data Storage

All data saved locally in browser (localStorage):
- No database setup needed
- Data persists between sessions
- Perfect for MVP and testing
- Export data anytime

---

## Performance Tips

- ✓ App loads in ~1 second
- ✓ Instant page transitions
- ✓ AI responses in 2-3 seconds
- ✓ Works offline for UI (API needs internet)

---

## What's Next?

1. **Try all features** - Explore each module
2. **Read documentation** - See README.md for details
3. **Deploy** - Push to Vercel or your host
4. **Customize** - Adapt to your needs
5. **Contribute** - See CONTRIBUTING.md

---

## Support

- **Questions?** See FAQ in README.md
- **Issues?** See TROUBLESHOOTING.md
- **API help?** See API_DOCUMENTATION.md
- **Workflow help?** See DETAILED_WORKFLOW.md

---

## Happy Building! 🚀

Questions? Create an issue on GitHub or check the documentation.

Enjoy using NxtWave Instructor Operations!
