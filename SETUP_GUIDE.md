# Complete Setup Guide for GitHub and Deployment

## Table of Contents
1. [Local Setup](#local-setup)
2. [GitHub Setup](#github-setup)
3. [Vercel Deployment](#vercel-deployment)
4. [Custom Domain](#custom-domain)
5. [Troubleshooting](#troubleshooting)

## Local Setup

### Step 1: Prerequisites
- Install [Node.js](https://nodejs.org/) (v18 or higher)
- Install [Git](https://git-scm.com/)
- Install [pnpm](https://pnpm.io/) or use npm

### Step 2: Clone Repository (Future)
\`\`\`bash
git clone https://github.com/yourusername/nxtwave-instructor-ops.git
cd nxtwave-instructor-ops
\`\`\`

### Step 3: Install Dependencies
\`\`\`bash
pnpm install
# or
npm install
\`\`\`

### Step 4: Start Development Server
\`\`\`bash
pnpm dev
\`\`\`

Visit `http://localhost:3000` in your browser.

### Step 5: Build for Production
\`\`\`bash
pnpm build
pnpm start
\`\`\`

## GitHub Setup

### First Time: Initialize Repository

1. **Create new folder and initialize git**
   \`\`\`bash
   cd nxtwave-instructor-ops
   git init
   \`\`\`

2. **Configure git user** (one time)
   \`\`\`bash
   git config --global user.name "Your Name"
   git config --global user.email "your.email@example.com"
   \`\`\`

3. **Add all files**
   \`\`\`bash
   git add .
   \`\`\`

4. **Create initial commit**
   \`\`\`bash
   git commit -m "Initial commit: NxtWave Instructor Operations MVP v1.0.0"
   \`\`\`

### Create GitHub Repository

1. Go to [GitHub.com](https://github.com/new)
2. Fill in details:
   - **Repository name**: `nxtwave-instructor-ops`
   - **Description**: Professional training institute management system
   - **Visibility**: Public (or Private if preferred)
   - **Do NOT initialize** with README, .gitignore, or license
3. Click **Create repository**

### Push to GitHub

1. **Add remote origin**
   \`\`\`bash
   git remote add origin https://github.com/yourusername/nxtwave-instructor-ops.git
   \`\`\`

2. **Rename branch to main** (if on master)
   \`\`\`bash
   git branch -M main
   \`\`\`

3. **Push to GitHub**
   \`\`\`bash
   git push -u origin main
   \`\`\`

### Verify Setup
- Visit `https://github.com/yourusername/nxtwave-instructor-ops`
- Confirm all files are uploaded
- Check that README.md displays properly

## Vercel Deployment

### Step 1: Create Vercel Account
1. Go to [Vercel.com](https://vercel.com/signup)
2. Sign up (GitHub/GitLab/GitBucket or email)
3. Verify email

### Step 2: Connect GitHub to Vercel

1. Log into [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **Add New... > Project**
3. Click **Import Git Repository**
4. Search for `nxtwave-instructor-ops`
5. Click **Import**

### Step 3: Configure Project

- **Project Name**: Keep as `nxtwave-instructor-ops`
- **Framework**: Select **Next.js**
- **Root Directory**: Leave as `./`
- **Build Command**: Leave default
- **Output Directory**: Leave default

### Step 4: Deploy

1. Click **Deploy**
2. Wait for build to complete (2-3 minutes)
3. Once complete, you'll get a live URL like:
   \`\`\`
   https://nxtwave-instructor-ops.vercel.app
   \`\`\`

### Step 5: Automatic Deployments

Every push to `main` branch will automatically deploy:
\`\`\`bash
git push origin main
\`\`\`

Vercel will rebuild and redeploy automatically!

## Custom Domain

### Add Custom Domain to Vercel

1. In Vercel Dashboard, go to your project
2. Click **Settings** > **Domains**
3. Click **Add Domain**
4. Enter your domain: `nxtwave-instructor-ops.com`
5. Follow DNS configuration instructions

### DNS Setup (Example: Namecheap)

1. Go to domain registrar
2. Find DNS settings
3. Add CNAME record pointing to Vercel
4. Wait 24-48 hours for propagation

## Git Workflow for Future Updates

### Adding New Features

\`\`\`bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
# ... edit files ...

# Stage changes
git add .

# Commit
git commit -m "[feat] Add new feature description"

# Push to GitHub
git push origin feature/new-feature
\`\`\`

### Creating Pull Request

1. Go to GitHub repository
2. Click **Compare & pull request**
3. Add title and description
4. Click **Create pull request**
5. Review and merge to main
6. Automatic Vercel deployment happens!

### Merge to Main

\`\`\`bash
# Switch to main
git checkout main

# Pull latest
git pull origin main

# Delete feature branch locally
git branch -d feature/new-feature

# Delete remote branch
git push origin --delete feature/new-feature
\`\`\`

## Environment Variables

### Local Development (.env.local)
Create `.env.local` file (NOT committed to git):
\`\`\`
NEXT_PUBLIC_APP_NAME=NxtWave Instructor Operations
NODE_ENV=development
\`\`\`

### Vercel Deployment

1. In Vercel Dashboard, go to your project
2. Click **Settings** > **Environment Variables**
3. Add variables as needed
4. Redeploy project

## Monitoring & Maintenance

### GitHub

- Check **Actions** tab for workflow status
- Monitor **Issues** and **Discussions**
- Review pull requests regularly

### Vercel

- Check deployment status in **Deployments** tab
- Monitor **Analytics** for usage
- Check **Logs** for errors

## Troubleshooting

### Git Push Issues

**Problem**: `fatal: pathspec 'origin' does not match any file(s) in the index`

**Solution**:
\`\`\`bash
git remote -v  # Check remotes
git remote add origin https://github.com/yourusername/nxtwave-instructor-ops.git
\`\`\`

### Vercel Build Fails

**Solution**:
1. Check **Build Logs** in Vercel Dashboard
2. Ensure all dependencies are listed in package.json
3. Verify environment variables are set
4. Try rebuilding: Click **Redeploy** button

### GitHub Can't Find Changes

**Solution**:
\`\`\`bash
git status  # See what changed
git add .   # Stage all changes
git commit -m "Message"
git push
\`\`\`

### Port Already in Use

**Solution**:
\`\`\`bash
# Kill process or use different port
pnpm dev -p 3001
\`\`\`

## Quick Reference

| Task | Command |
|------|---------|
| Check git status | `git status` |
| View commits | `git log` |
| Undo last commit | `git reset --soft HEAD~1` |
| Create new branch | `git checkout -b branch-name` |
| Switch branch | `git checkout branch-name` |
| Delete branch | `git branch -d branch-name` |
| Update from remote | `git pull` |
| View remotes | `git remote -v` |
| Install dependencies | `pnpm install` |
| Start dev server | `pnpm dev` |
| Build production | `pnpm build` |

## Resources

- [GitHub Docs](https://docs.github.com)
- [Git Documentation](https://git-scm.com/doc)
- [Vercel Docs](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)

---

**Need more help?** Check CONTRIBUTING.md or create an issue on GitHub!
