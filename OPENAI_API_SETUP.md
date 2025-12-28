# 🔑 OpenAI API Key Setup Guide

A complete step-by-step guide to get your OpenAI API key and configure it for the Twitter Post Generator.

---

## Step 1: Visit OpenAI Platform

1. Open your browser and go to **[https://platform.openai.com](https://platform.openai.com)**
2. You'll see the OpenAI Platform homepage

---

## Step 2: Sign In or Sign Up

1. Click on **"Log in"** or **"Sign up"** button
2. Sign in with your **email, Google, Microsoft, or Apple account**
3. If signing up, verify your email address

> [!TIP]
> If you're new to OpenAI, you may get some free credits to start with!

---

## Step 3: Navigate to API Keys

1. Once signed in, click on your profile icon in the top-right corner
2. Select **"View API Keys"** from the dropdown
3. Or go directly to: **[https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)**

---

## Step 4: Create a New API Key

1. Click on **"+ Create new secret key"** button
2. Give your key a name (e.g., "Twitter Post Generator")
3. Click **"Create secret key"**
4. Your new API key will be displayed

---

## Step 5: Copy Your API Key

1. Click the **"Copy"** button next to the key
2. **Important**: Save this key somewhere safe - you won't be able to see it again!

> [!CAUTION]
> Never share your API key publicly or commit it to version control. Keep it secret!

The key will look something like: `sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

---

## Step 6: Add the API Key to Your Project

### Option A: Create `.env.local` file (Recommended)

1. Open your project folder: `/home/karfa/Work/projects/Twitter-post`
2. Create a new file named `.env.local` in the root directory
3. Add the following line, replacing `YOUR_API_KEY` with your actual key:

```env
OPENAI_API_KEY=YOUR_API_KEY
```

**Example:**

```env
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

4. Save the file

### Option B: Using Terminal

Run this command in your project directory (replace with your actual key):

```bash
echo "OPENAI_API_KEY=sk-proj-xxxxx" > .env.local
```

---

## Step 7: Check Your Billing (Important!)

OpenAI requires a payment method for API usage beyond free credits.

1. Go to **[https://platform.openai.com/settings/organization/billing](https://platform.openai.com/settings/organization/billing)**
2. Add a payment method if you haven't already
3. Optionally, set a usage limit to control spending

> [!IMPORTANT]
> Without billing set up, you may get "insufficient_quota" errors even with a valid API key.

---

## Step 8: Restart the Development Server

If the dev server is already running, you need to restart it for the changes to take effect:

1. Stop the current server: Press `Ctrl + C` in the terminal
2. Start it again:

```bash
npm run dev
```

---

## Step 9: Verify the Setup

1. Open your browser to **[http://localhost:3000](http://localhost:3000)**
2. Enter a news topic (e.g., "SpaceX launch")
3. Click **"Generate Post"**
4. If configured correctly, you'll see a generated tweet with an AI image!

---

## ❌ Troubleshooting

### Error: "API key not configured"

**Cause:** The `.env.local` file is missing or the key is not set correctly.

**Solution:**

1. Check that `.env.local` exists in the project root
2. Verify the key is on a single line: `OPENAI_API_KEY=your_key`
3. Make sure there are no extra spaces around the `=` sign
4. Restart the dev server

---

### Error: "Invalid API key"

**Cause:** The API key is incorrect, malformed, or has been revoked.

**Solution:**

1. Go back to [OpenAI API Keys](https://platform.openai.com/api-keys)
2. Create a new API key
3. Update your `.env.local` file
4. Restart the dev server

---

### Error: "insufficient_quota" or "Rate limit exceeded"

**Cause:** You've used all your free credits or don't have billing set up.

**Solution:**

1. Go to [OpenAI Billing](https://platform.openai.com/settings/organization/billing)
2. Add a payment method
3. Purchase credits or enable pay-as-you-go

---

## 📋 Quick Reference

| Item             | Value                                                     |
| ---------------- | --------------------------------------------------------- |
| API Keys URL     | https://platform.openai.com/api-keys                      |
| Billing URL      | https://platform.openai.com/settings/organization/billing |
| Environment File | `.env.local`                                              |
| Variable Name    | `OPENAI_API_KEY`                                          |
| Text Model       | `gpt-4o-mini`                                             |
| Image Model      | `dall-e-3`                                                |

---

## 💰 Pricing Info

| Model               | Approximate Cost             |
| ------------------- | ---------------------------- |
| GPT-4o-mini         | ~$0.15 per 1M input tokens   |
| DALL-E 3 (Standard) | ~$0.04 per image (1024x1024) |

A typical post generation costs approximately **$0.05 or less**.

---

## 🔒 Security Best Practices

1. **Never commit** `.env.local` to Git (it's already in `.gitignore`)
2. **Don't share** your API key with anyone
3. **Rotate keys** regularly if you suspect a leak
4. **Set usage limits** in OpenAI dashboard to prevent unexpected charges

---

## 📚 Additional Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [OpenAI Pricing](https://openai.com/pricing)
- [API Key Best Practices](https://platform.openai.com/docs/guides/security-best-practices)
