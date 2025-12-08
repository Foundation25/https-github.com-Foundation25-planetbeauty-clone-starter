# PlanetBeauty Clone - Complete Tutorial

Welcome to the PlanetBeauty Clone Starter project! This tutorial will guide you through setting up and running this e-commerce application.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Configuring Environment Variables](#configuring-environment-variables)
4. [Running the Application](#running-the-application)
5. [Project Structure](#project-structure)
6. [Development Guidelines](#development-guidelines)
7. [Deployment](#deployment)
8. [Troubleshooting](#troubleshooting)

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v16 or higher)
- npm or yarn package manager
- Git
- A code editor (VS Code recommended)
- A database (PostgreSQL, MySQL, or MongoDB depending on your choice)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Foundation25/planetbeauty-clone-starter.git
cd planetbeauty-clone-starter
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

## Configuring Environment Variables

Environment variables are crucial for configuring your application without hardcoding sensitive information in your source code. This section provides comprehensive guidance on setting up your environment variables properly.

### What are Environment Variables?

Environment variables are dynamic values that can affect the behavior of running processes on a computer. In web development, they're used to:
- Store sensitive information (API keys, database credentials)
- Configure different environments (development, staging, production)
- Manage feature flags
- Set application-specific settings

### Step 1: Create Your Environment File

1. **Locate the example file**: Look for `.env.example` in the root directory of the project. If it doesn't exist, you'll create one from scratch.

2. **Create your `.env` file**:
```bash
# On macOS/Linux
cp .env.example .env

# On Windows (Command Prompt)
copy .env.example .env

# On Windows (PowerShell)
Copy-Item .env.example .env
```

3. **Open the `.env` file** in your code editor. This file should **never** be committed to version control (it should be listed in `.gitignore`).

### Step 2: Understanding Required Environment Variables

Below is a comprehensive list of environment variables you'll need to configure.

**How to Read This Section:**
Each environment variable is documented in the following format:
- **`VARIABLE_NAME`** - This is the exact name you'll use in your `.env` file (shown in bold with backticks)
- **(Required)** or **(Optional)** - Indicates if the variable is mandatory
- **Purpose** - What this variable does
- **Example** - A sample value you can use as reference (replace with your actual values)

**For example:** If you see **`PORT`** (Optional), you would add this line to your `.env` file:
```
PORT=3000
```
Where `PORT` is the variable name and `3000` is the value.

---

#### Database Configuration

**`DATABASE_URL`** (Required)
- **Purpose**: Connection string for your database
- **Format**: `postgresql://username:password@hostname:port/database_name`
- **Example**: `postgresql://admin:secretpass@localhost:5432/planetbeauty_dev`
- **Notes**: 
  - For PostgreSQL: `postgresql://[user[:password]@][host][:port][/dbname]`
  - For MongoDB: `mongodb://[user:password@]host[:port][/database]`
  - For MySQL: `mysql://[user[:password]@][host][:port]/database`

**`DB_HOST`** (Alternative to DATABASE_URL)
- **Purpose**: Database server hostname
- **Example**: `localhost` or `db.example.com`

**`DB_PORT`** (Alternative to DATABASE_URL)
- **Purpose**: Database server port
- **Example**: `5432` (PostgreSQL), `3306` (MySQL), `27017` (MongoDB)

**`DB_NAME`** (Alternative to DATABASE_URL)
- **Purpose**: Name of your database
- **Example**: `planetbeauty_dev`

**`DB_USER`** (Alternative to DATABASE_URL)
- **Purpose**: Database username
- **Example**: `admin`

**`DB_PASSWORD`** (Alternative to DATABASE_URL)
- **Purpose**: Database password
- **Example**: `your_secure_password_here`

#### Application Configuration

**`NODE_ENV`** (Required)
- **Purpose**: Defines the environment your app is running in
- **Allowed Values**: `development`, `production`, `test`, `staging`
- **Example**: `development`
- **Notes**: Affects logging, error handling, and optimization

**`PORT`** (Optional)
- **Purpose**: Port number for the application server
- **Default**: `3000`
- **Example**: `3000`

**`APP_URL`** (Required)
- **Purpose**: Base URL of your application
- **Example**: `http://localhost:3000` (development) or `https://planetbeauty.example.com` (production)
- **Notes**: Used for generating absolute URLs, redirects, and email links

**`API_URL`** (Optional)
- **Purpose**: Base URL for API endpoints if separate from main app
- **Example**: `http://localhost:4000/api` or `https://api.planetbeauty.example.com`

#### Authentication & Security

**`JWT_SECRET`** (Required)
- **Purpose**: Secret key for signing JSON Web Tokens
- **Example**: `your-super-secret-jwt-key-change-this-in-production`
- **Security**: Use a strong, randomly generated string (minimum 32 characters)
- **Generate**: Run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

**`JWT_EXPIRES_IN`** (Optional)
- **Purpose**: JWT token expiration time
- **Example**: `7d` (7 days), `24h` (24 hours), `3600` (3600 seconds)
- **Default**: `1d`

**`SESSION_SECRET`** (Required if using sessions)
- **Purpose**: Secret key for session encryption
- **Example**: `another-super-secret-session-key-change-this`
- **Security**: Use a different secret from JWT_SECRET
- **Generate**: Run `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

**`BCRYPT_ROUNDS`** (Optional)
- **Purpose**: Number of salt rounds for bcrypt password hashing
- **Example**: `10`
- **Notes**: Higher = more secure but slower. 10-12 is recommended.

#### Email Service Configuration

**`EMAIL_SERVICE`** (Required for email features)
- **Purpose**: Email service provider
- **Example**: `gmail`, `sendgrid`, `mailgun`, `ses`

**`EMAIL_HOST`** (Required for SMTP)
- **Purpose**: SMTP server hostname
- **Example**: `smtp.gmail.com`, `smtp.sendgrid.net`

**`EMAIL_PORT`** (Required for SMTP)
- **Purpose**: SMTP server port
- **Example**: `587` (TLS), `465` (SSL), `25` (unsecured)

**`EMAIL_USER`** (Required for email features)
- **Purpose**: Email account username or API key
- **Example**: `noreply@planetbeauty.com`

**`EMAIL_PASSWORD`** (Required for email features)
- **Purpose**: Email account password or API secret
- **Example**: `your_email_password_or_api_key`
- **Security**: For Gmail, use App Passwords instead of your actual password

**`EMAIL_FROM`** (Required for email features)
- **Purpose**: Default sender email address
- **Example**: `"PlanetBeauty" <noreply@planetbeauty.com>`

#### Payment Gateway Configuration

**`STRIPE_PUBLIC_KEY`** (Required for Stripe payments)
- **Purpose**: Stripe publishable key (client-side)
- **Example**: `pk_test_51Abc...` (test) or `pk_live_51Abc...` (production)
- **Security**: This can be exposed to the client

**`STRIPE_SECRET_KEY`** (Required for Stripe payments)
- **Purpose**: Stripe secret key (server-side)
- **Example**: `sk_test_51Abc...` (test) or `sk_live_51Abc...` (production)
- **Security**: NEVER expose this to the client or commit to git

**`STRIPE_WEBHOOK_SECRET`** (Optional but recommended)
- **Purpose**: Secret for verifying Stripe webhook signatures
- **Example**: `whsec_...`
- **Notes**: Get this from your Stripe webhook settings

#### Cloud Storage (for product images)

**`AWS_ACCESS_KEY_ID`** (Required for AWS S3)
- **Purpose**: AWS access key for S3 bucket access
- **Example**: `AKIAIOSFODNN7EXAMPLE`

**`AWS_SECRET_ACCESS_KEY`** (Required for AWS S3)
- **Purpose**: AWS secret key for S3 bucket access
- **Example**: `wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY`

**`AWS_REGION`** (Required for AWS S3)
- **Purpose**: AWS region where your S3 bucket is located
- **Example**: `us-east-1`, `eu-west-1`

**`AWS_S3_BUCKET`** (Required for AWS S3)
- **Purpose**: Name of your S3 bucket
- **Example**: `planetbeauty-product-images`

**`CLOUDINARY_CLOUD_NAME`** (Alternative to AWS - for Cloudinary)
- **Purpose**: Your Cloudinary cloud name
- **Example**: `your-cloud-name`

**`CLOUDINARY_API_KEY`** (Alternative to AWS - for Cloudinary)
- **Purpose**: Cloudinary API key
- **Example**: `123456789012345`

**`CLOUDINARY_API_SECRET`** (Alternative to AWS - for Cloudinary)
- **Purpose**: Cloudinary API secret
- **Example**: `abcdefghijklmnopqrstuvwxyz123456`

#### External APIs & Services

**`GOOGLE_ANALYTICS_ID`** (Optional)
- **Purpose**: Google Analytics tracking ID
- **Example**: `UA-XXXXX-Y` or `G-XXXXXXXXXX`

**`SENTRY_DSN`** (Optional - for error tracking)
- **Purpose**: Sentry Data Source Name for error logging
- **Example**: `https://abc123@o123456.ingest.sentry.io/123456`

**`REDIS_URL`** (Optional - for caching)
- **Purpose**: Redis connection URL for caching and sessions
- **Example**: `redis://localhost:6379`
- **Notes**: Used for session storage and caching in production

#### Social Authentication (Optional)

**`GOOGLE_CLIENT_ID`** (For Google OAuth)
- **Purpose**: Google OAuth client ID
- **Example**: `123456789012-abc...apps.googleusercontent.com`

**`GOOGLE_CLIENT_SECRET`** (For Google OAuth)
- **Purpose**: Google OAuth client secret
- **Example**: `GOCSPX-abc...`

**`FACEBOOK_APP_ID`** (For Facebook OAuth)
- **Purpose**: Facebook app ID
- **Example**: `1234567890123456`

**`FACEBOOK_APP_SECRET`** (For Facebook OAuth)
- **Purpose**: Facebook app secret
- **Example**: `abc123def456...`

### Step 3: Example Environment File

Here's a complete example `.env` file with all possible variables:

```env
# Application Settings
NODE_ENV=development
PORT=3000
APP_URL=http://localhost:3000
API_URL=http://localhost:3000/api

# Database Configuration (choose one method)
# Method 1: Connection URL
DATABASE_URL=postgresql://admin:password123@localhost:5432/planetbeauty_dev

# Method 2: Individual credentials (comment out if using DATABASE_URL)
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=planetbeauty_dev
# DB_USER=admin
# DB_PASSWORD=password123

# Authentication & Security
JWT_SECRET=your-super-secret-jwt-key-here-replace-with-random-string
JWT_EXPIRES_IN=7d
SESSION_SECRET=your-super-secret-session-key-here-replace-with-random-string
BCRYPT_ROUNDS=10

# Email Configuration
EMAIL_SERVICE=gmail
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=noreply@planetbeauty.com
EMAIL_PASSWORD=your_app_password_here
EMAIL_FROM="PlanetBeauty" <noreply@planetbeauty.com>

# Payment Gateway (Stripe)
STRIPE_PUBLIC_KEY=pk_test_51AbcDefGhiJklMnoPqrStuvWxyz
STRIPE_SECRET_KEY=sk_test_51AbcDefGhiJklMnoPqrStuvWxyz
STRIPE_WEBHOOK_SECRET=whsec_AbcDefGhiJklMnoPqrStuvWxyz

# Cloud Storage (AWS S3)
AWS_ACCESS_KEY_ID=AKIA_YOUR_AWS_ACCESS_KEY_ID_HERE
AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key_here_replace_this
AWS_REGION=us-east-1
AWS_S3_BUCKET=planetbeauty-product-images

# Alternative: Cloudinary (comment out AWS if using this)
# CLOUDINARY_CLOUD_NAME=your-cloud-name
# CLOUDINARY_API_KEY=123456789012345
# CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz123456

# External Services (Optional)
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
SENTRY_DSN=https://abc123@o123456.ingest.sentry.io/123456
REDIS_URL=redis://localhost:6379

# Social Authentication (Optional)
GOOGLE_CLIENT_ID=123456789012-abc.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-abc123
FACEBOOK_APP_ID=1234567890123456
FACEBOOK_APP_SECRET=abc123def456
```

### Step 4: Environment-Specific Configuration

#### Development Environment

For local development, you can use:
- Local database (PostgreSQL, MySQL, or MongoDB running on your machine)
- Test mode for payment gateways (Stripe test keys)
- Local email testing (Mailtrap, Ethereal, or console logging)
- Mock S3 or local file storage

Example development `.env`:
```env
NODE_ENV=development
PORT=3000
APP_URL=http://localhost:3000
DATABASE_URL=postgresql://localhost:5432/planetbeauty_dev
JWT_SECRET=dev-secret-key-change-in-production
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

#### Staging Environment

Staging should mirror production as closely as possible:
```env
NODE_ENV=staging
APP_URL=https://staging.planetbeauty.com
DATABASE_URL=postgresql://user:pass@staging-db.example.com:5432/planetbeauty_staging
JWT_SECRET=staging-secret-key-different-from-dev
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

#### Production Environment

Production requires all security measures:
```env
NODE_ENV=production
APP_URL=https://planetbeauty.com
DATABASE_URL=postgresql://user:pass@production-db.example.com:5432/planetbeauty_prod
JWT_SECRET=production-secret-key-very-secure-and-random
STRIPE_PUBLIC_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
SENTRY_DSN=https://...
```

### Step 5: Security Best Practices

#### DO's ✅

1. **Always add `.env` to `.gitignore`**
   ```bash
   echo ".env" >> .gitignore
   ```

2. **Use strong, random secrets**
   - Generate JWT_SECRET: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - Generate SESSION_SECRET: `openssl rand -hex 32`

3. **Use different secrets for different environments**
   - Never reuse development secrets in production

4. **Provide a `.env.example` file** with dummy values:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/dbname
   JWT_SECRET=your-jwt-secret-here
   ```

5. **Use environment-specific settings**
   - Different database for dev/staging/production
   - Test API keys for development

6. **Encrypt sensitive environment variables** in CI/CD pipelines

7. **Rotate secrets regularly** (every 90 days recommended)

8. **Limit access** to environment variables in production

#### DON'Ts ❌

1. **Never commit `.env` files** to version control
2. **Never hardcode secrets** in your source code
3. **Never share production credentials** via email or chat
4. **Never log sensitive environment variables**
5. **Never use the same secrets** across environments
6. **Never expose secret keys** to the client-side code

### Step 6: Loading Environment Variables

#### In Node.js Applications

Install the `dotenv` package:
```bash
npm install dotenv
```

Load environment variables at the top of your main file:
```javascript
// Load environment variables first
require('dotenv').config();

// Now you can access them
const dbUrl = process.env.DATABASE_URL;
const port = process.env.PORT || 3000;
```

#### In Next.js Applications

Next.js has built-in support for environment variables:
- `.env.local` - loaded in all environments, ignored by git
- `.env.development` - loaded in development
- `.env.production` - loaded in production

Prefix client-side variables with `NEXT_PUBLIC_`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
DATABASE_URL=postgresql://... # Server-side only
```

#### In React Applications (Create React App)

Prefix all variables with `REACT_APP_`:
```env
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_...
```

Access them with:
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

### Step 7: Platform-Specific Setup

#### Deploying to Heroku

```bash
# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set DATABASE_URL=postgresql://...
heroku config:set JWT_SECRET=your-secret

# View all config vars
heroku config

# Edit config vars
heroku config:edit
```

#### Deploying to Vercel

Create `vercel.json` or use the Vercel dashboard:
```json
{
  "env": {
    "DATABASE_URL": "@database-url",
    "JWT_SECRET": "@jwt-secret"
  }
}
```

Or via CLI:
```bash
vercel env add DATABASE_URL
vercel env add JWT_SECRET
```

#### Deploying to AWS (Elastic Beanstalk)

Create `.ebextensions/environment.config`:
```yaml
option_settings:
  - option_name: NODE_ENV
    value: production
  - option_name: DATABASE_URL
    value: postgresql://...
```

Or use AWS Systems Manager Parameter Store for secrets.

#### Deploying to DigitalOcean App Platform

Use the dashboard to add environment variables, or via `app.yaml`:
```yaml
envs:
  - key: NODE_ENV
    value: production
  - key: DATABASE_URL
    value: ${db.DATABASE_URL}
  - key: JWT_SECRET
    type: SECRET
    value: your-secret
```

#### Using Docker

Create a `.env` file and use it with Docker:
```bash
docker run --env-file .env your-image
```

Or in `docker-compose.yml`:
```yaml
services:
  app:
    env_file:
      - .env
    environment:
      - NODE_ENV=production
```

### Step 8: Validating Your Configuration

After setting up your environment variables, validate them:

1. **Check if variables are loaded**:
   ```javascript
   console.log('Environment:', process.env.NODE_ENV);
   console.log('Database URL:', process.env.DATABASE_URL ? 'Set' : 'Not set');
   console.log('JWT Secret:', process.env.JWT_SECRET ? 'Set' : 'Not set');
   ```

2. **Create a validation script** (`scripts/validate-env.js`):
   ```javascript
   require('dotenv').config();

   const required = [
     'NODE_ENV',
     'DATABASE_URL',
     'JWT_SECRET',
     'SESSION_SECRET',
   ];

   const missing = required.filter(key => !process.env[key]);

   if (missing.length > 0) {
     console.error('Missing required environment variables:');
     missing.forEach(key => console.error(`  - ${key}`));
     process.exit(1);
   }

   console.log('✅ All required environment variables are set');
   ```

3. **Run the validation**:
   ```bash
   node scripts/validate-env.js
   ```

### Troubleshooting Environment Variables

#### Issue: Variables Not Loading

**Solution:**
1. Ensure `.env` is in the root directory
2. Check that `dotenv` is loaded before accessing variables:
   ```javascript
   require('dotenv').config();
   ```
3. Verify file name is exactly `.env` (not `env.txt` or `.env.txt`)
4. Restart your development server after changing `.env`

#### Issue: Variables Work Locally But Not in Production

**Solution:**
1. Check if `.env` is in `.gitignore` (it should be)
2. Set environment variables in your hosting platform
3. Verify environment variables are set: `heroku config` or check dashboard
4. Make sure you're not relying on `.env` file in production

#### Issue: Sensitive Data Exposed

**Solution:**
1. Immediately rotate compromised secrets
2. Check git history: `git log --all -- .env`
3. If committed, remove from history:
   ```bash
   git filter-branch --force --index-filter \
     "git rm --cached --ignore-unmatch .env" \
     --prune-empty --tag-name-filter cat -- --all
   ```
4. Force push (if repository is not public or coordinate with team)

#### Issue: Database Connection Fails

**Solution:**
1. Verify `DATABASE_URL` format is correct
2. Check database is running: `psql` or `mysql -u root -p`
3. Test connection independently
4. Check firewall/network settings
5. Verify database credentials are correct

#### Issue: "Cannot find module 'dotenv'"

**Solution:**
```bash
npm install dotenv
# or
yarn add dotenv
```

## Running the Application

Once your environment variables are configured:

```bash
# Development mode
npm run dev

# Production mode
npm start

# Run tests
npm test
```

## Project Structure

```
planetbeauty-clone-starter/
├── src/
│   ├── components/     # React components
│   ├── pages/         # Page components
│   ├── utils/         # Utility functions
│   ├── config/        # Configuration files
│   └── styles/        # CSS/styling files
├── public/            # Static assets
├── .env               # Environment variables (not in git)
├── .env.example       # Example environment file
├── .gitignore         # Git ignore rules
└── package.json       # Dependencies
```

## Development Guidelines

1. **Code Style**: Follow the existing code style in the project
2. **Commits**: Write clear, descriptive commit messages
3. **Branches**: Create feature branches for new work
4. **Testing**: Write tests for new features
5. **Security**: Never commit sensitive data

## Deployment

Before deploying to production:

1. ✅ Set all required environment variables in your hosting platform
2. ✅ Use production database and API keys
3. ✅ Enable HTTPS
4. ✅ Set `NODE_ENV=production`
5. ✅ Test in staging environment first
6. ✅ Set up error monitoring (Sentry)
7. ✅ Configure backups for database
8. ✅ Set up CI/CD pipeline

## Troubleshooting

### Common Issues

**Application won't start**
- Check that all required environment variables are set
- Verify database is running and accessible
- Check logs for specific error messages

**Database connection errors**
- Verify `DATABASE_URL` is correct
- Check database server is running
- Verify network connectivity

**Payment processing issues**
- Ensure you're using correct Stripe keys for your environment
- Check webhook endpoints are configured
- Verify API version compatibility

**Email not sending**
- Check email service credentials
- Verify SMTP settings
- Check spam folder
- Review email service logs

### Getting Help

- Check the [Issues](https://github.com/Foundation25/planetbeauty-clone-starter/issues) page
- Review documentation for third-party services
- Contact the development team

## Additional Resources

- [Environment Variables Best Practices](https://12factor.net/config)
- [Node.js dotenv documentation](https://github.com/motdotla/dotenv)
- [Security Checklist for Node.js](https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html)

---

**Note**: This is a starter template. Customize the environment variables based on your specific project requirements and the services you're using.
