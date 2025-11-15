# Troubleshooting Guide

## Common Issues and Solutions

### Installation & Setup Issues

#### Issue: `npm install` fails with permission error
**Symptoms**: 
\`\`\`
npm ERR! code EACCES
npm ERR! syscall mkdir
\`\`\`

**Solutions**:
\`\`\`bash
# Option 1: Fix npm permissions (recommended)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH

# Option 2: Use sudo (not recommended)
sudo npm install

# Option 3: Use pnpm instead
npm install -g pnpm
pnpm install
\`\`\`

#### Issue: Node.js version mismatch
**Symptoms**: 
\`\`\`
Engine "node" does not satisfy the requirement
\`\`\`

**Solutions**:
\`\`\`bash
# Check Node version
node --version

# Update Node.js
# Visit https://nodejs.org and download v18+

# Or use nvm (Node Version Manager)
curl https://raw.githubusercontent.com/creationix/nvm/master/install.sh | bash
nvm install 18
nvm use 18
\`\`\`

#### Issue: Module not found error
**Symptoms**: 
\`\`\`
Cannot find module '@/components/...'
\`\`\`

**Solutions**:
- Ensure all files are in correct location
- Check file path in imports
- Run `npm install` again
- Clear node_modules: `rm -rf node_modules && npm install`

---

### Development Server Issues

#### Issue: Port 3000 already in use
**Symptoms**: 
\`\`\`
Error: listen EADDRINUSE: address already in use :::3000
\`\`\`

**Solutions**:
\`\`\`bash
# Option 1: Kill the process using port 3000
# macOS/Linux
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Option 2: Use different port
npm run dev -- -p 3001
\`\`\`

#### Issue: Hot reload not working
**Symptoms**: 
Changes not reflecting without manual refresh

**Solutions**:
\`\`\`bash
# Option 1: Clear Next.js cache
rm -rf .next
npm run dev

# Option 2: Use full browser refresh
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (macOS)

# Option 3: Restart dev server
# Stop with Ctrl+C, then run npm run dev
\`\`\`

#### Issue: CSS/Tailwind classes not applied
**Symptoms**: 
Styling not showing up despite using correct classes

**Solutions**:
\`\`\`bash
# Option 1: Rebuild CSS
npm run build

# Option 2: Clear browser cache
- Open DevTools (F12)
- Right-click refresh button
- Select "Empty cache and hard refresh"

# Option 3: Check globals.css
# Ensure import at top of layout.tsx
\`\`\`

---

### Login & Authentication Issues

#### Issue: Cannot login with demo credentials
**Symptoms**: 
Login page shows "Invalid credentials" error

**Solutions**:
- Verify credentials: `demo@nxtwave.com` / `password`
- Clear localStorage:
  \`\`\`javascript
  // In browser console (F12)
  localStorage.clear()
  location.reload()
  \`\`\`
- Check browser console for errors
- Verify JavaScript is enabled

#### Issue: Session not persisting
**Symptoms**: 
Gets logged out after page refresh

**Solutions**:
\`\`\`javascript
// Check localStorage in console
localStorage.getItem('instructor')

// If empty, localStorage may be disabled
// Check browser privacy settings
\`\`\`

#### Issue: Stuck on login page after login
**Symptoms**: 
Clicks login but nothing happens

**Solutions**:
- Check browser console for JavaScript errors (F12)
- Clear browser cache and cookies
- Try private/incognito mode
- Try different browser
- Check localStorage permissions

---

### Data & Persistence Issues

#### Issue: Data not saving
**Symptoms**: 
Added subjects/bookings but they disappear after refresh

**Solutions**:
1. **Check localStorage enabled**:
   \`\`\`javascript
   // In browser console
   try {
     localStorage.setItem('test', 'test')
     localStorage.removeItem('test')
     console.log('localStorage works')
   } catch (e) {
     console.log('localStorage disabled')
   }
   \`\`\`

2. **Check browser privacy settings**:
   - Chrome: Settings → Privacy → Cookies and other site data
   - Firefox: Settings → Privacy → Cookies and Site Data

3. **Use non-private window**:
   - Private/Incognito windows often have limited localStorage

4. **Check storage quota**:
   \`\`\`javascript
   navigator.storage.estimate().then(est => {
     console.log('Available:', est.quota)
     console.log('Used:', est.usage)
   })
   \`\`\`

#### Issue: Data corrupted or won't load
**Symptoms**: 
White screen or console errors about JSON

**Solutions**:
\`\`\`javascript
// Clear corrupted data
localStorage.clear()
location.reload()

// Or selectively clear
localStorage.removeItem('subjects')
localStorage.removeItem('bookings')
\`\`\`

#### Issue: Cannot export/download data
**Symptoms**: 
Export button doesn't work or no download appears

**Solutions**:
- Check browser download settings
- Ensure JavaScript enabled
- Try different browser
- Check console for errors
- Disable browser extensions that block downloads

---

### UI/UX Issues

#### Issue: Responsive layout broken on mobile
**Symptoms**: 
Content overlapping or cut off on phone

**Solutions**:
\`\`\`bash
# Option 1: Hard refresh
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (macOS)

# Option 2: Check viewport meta tag in layout.tsx
# Should include: viewport={{ width: 'device-width', initialScale: 1 }}

# Option 3: Test with DevTools
# F12 → Device toolbar (Ctrl+Shift+M)
\`\`\`

#### Issue: Sidebar not visible
**Symptoms**: 
Navigation menu disappeared on desktop

**Solutions**:
- Check screen width (should be visible on desktop)
- Clear CSS cache: `rm -rf .next`
- Check Tailwind breakpoints
- Verify sidebar component in Dashboard

#### Issue: Colors look wrong
**Symptoms**: 
Text is hard to read or colors inverted

**Solutions**:
- Check theme settings
- Clear browser cache
- Check for dark mode conflicts
- Verify CSS files are loaded (DevTools → Sources)

#### Issue: Buttons/Forms not responsive
**Symptoms**: 
Clicking doesn't work, forms freeze

**Solutions**:
- Check browser console for JavaScript errors
- Verify form validation logic
- Check network tab for failed API calls
- Restart dev server

---

### AI Integration Issues

#### Issue: AI endpoints return errors
**Symptoms**: 
"Failed to analyze attendance" messages

**Solutions**:
\`\`\`javascript
// Check API response
fetch('/api/analyze-attendance', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    attendance: [{ date: '2025-01-15', count: 45, total: 50 }],
    studentName: 'Test'
  })
})
.then(r => r.json())
.then(d => console.log(d))
.catch(e => console.error(e))
\`\`\`

#### Issue: AI taking too long to respond
**Symptoms**: 
Spinning loader for >5 seconds

**Solutions**:
- Check network connection
- Verify API is running
- Check browser DevTools Network tab
- Try again (temporary network issue)
- Check Vercel AI Gateway status

#### Issue: Empty or nonsensical AI responses
**Symptoms**: 
AI returns garbled text or incomplete responses

**Solutions**:
- Provide more data in request
- Verify data format is correct
- Try with different data
- Check API logs

---

### Build & Deployment Issues

#### Issue: Build fails locally
**Symptoms**: 
\`\`\`
npm run build
# Returns errors
\`\`\`

**Solutions**:
\`\`\`bash
# Option 1: Check for TypeScript errors
npm run lint

# Option 2: Clear build cache
rm -rf .next node_modules
npm install
npm run build

# Option 3: Check for unused variables
# ESLint will report these
\`\`\`

#### Issue: Works locally but fails on Vercel
**Symptoms**: 
App works fine with `npm run dev` but deployment fails

**Solutions**:
1. Check Vercel deployment logs
2. Ensure all environment variables set
3. Verify all dependencies in package.json
4. Check for any hardcoded localhost URLs
5. Verify API routes are properly configured

#### Issue: Vercel deployment hangs
**Symptoms**: 
Stuck at "Building..." for >10 minutes

**Solutions**:
- Cancel deployment
- Check Vercel dashboard for issues
- Verify GitHub connection
- Try manual deploy: `vercel --prod`
- Check for infinite loops in code

---

### Browser-Specific Issues

#### Chrome Issues
**Problem**: "Uncaught SyntaxError: Unexpected token"
**Solution**: Clear cache → Settings → Privacy → Clear browsing data

#### Firefox Issues
**Problem**: CSS not loading
**Solution**: Check about:debugging for service workers

#### Safari Issues
**Problem**: localStorage not working in private mode
**Solution**: Use regular window, not private

#### Edge Issues
**Problem**: Similar to Chrome
**Solution**: Check edge://settings/privacy

---

### Performance Issues

#### Issue: App running slow
**Symptoms**: 
Clicking buttons delayed, navigation laggy

**Solutions**:
\`\`\`javascript
// Check localStorage size
let size = 0
for (let key in localStorage) {
  size += localStorage[key].length
}
console.log('localStorage size:', size, 'bytes')

// Clear old/unused data
localStorage.removeItem('old_key')
\`\`\`

#### Issue: High memory usage
**Symptoms**: 
Browser becomes unresponsive

**Solutions**:
- Check DevTools → Performance tab
- Close unused tabs
- Clear localStorage of large data
- Restart browser

---

### Network Issues

#### Issue: Cannot connect to API
**Symptoms**: 
Network errors when calling API endpoints

**Solutions**:
\`\`\`bash
# Check if dev server is running
lsof -i :3000

# Check API endpoint directly
curl http://localhost:3000/api/analyze-attendance

# Check CORS in browser console
\`\`\`

#### Issue: Intermittent API failures
**Symptoms**: 
Sometimes works, sometimes doesn't

**Solutions**:
- Check internet connection
- Verify dev server is stable
- Check for race conditions in code
- Implement retry logic

---

### Getting More Help

If issues persist:

1. **Check Documentation**:
   - README.md
   - DETAILED_WORKFLOW.md
   - ARCHITECTURE.md
   - API_DOCUMENTATION.md

2. **Search Issues**:
   - GitHub Issues: Already reported?
   - Stack Overflow: Similar problems?

3. **Create New Issue**:
   \`\`\`
   Title: [BUG] Descriptive title
   
   Description:
   - What you expected to happen
   - What actually happened
   - Steps to reproduce
   - Browser/OS info
   - Relevant logs
   \`\`\`

4. **Debug Checklist**:
   - [ ] Cleared browser cache
   - [ ] Restarted dev server
   - [ ] Checked browser console (F12)
   - [ ] Checked network tab
   - [ ] Tried different browser
   - [ ] Reviewed documentation
   - [ ] Searched existing issues

---

**Still stuck?** Open an issue on GitHub with detailed information!
