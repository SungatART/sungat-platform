# Cloudflare Security Setup Guide

## Overview

This guide will help you implement Cloudflare security features for the Sungat platform, including:

- DDoS Protection
- Web Application Firewall (WAF)
- Bot Protection
- Rate Limiting
- SSL/TLS Encryption
- Turnstile (CAPTCHA alternative)
- Security Headers

## 🚀 Quick Start

### Step 1: Add Your Domain to Cloudflare

1. **Sign up for Cloudflare** (if you haven't already)

   - Go to https://dash.cloudflare.com/sign-up
   - Choose the Free plan (or Pro/Business for advanced features)

2. **Add Your Domain**

   - Click "Add a Site"
   - Enter your domain (e.g., `sungat.com`)
   - Click "Add Site"

3. **Update Nameservers**
   - Cloudflare will provide you with nameservers
   - Update your domain registrar to use Cloudflare's nameservers
   - Wait for DNS propagation (usually 24-48 hours)

### Step 2: Configure DNS Records

Add the following DNS records in Cloudflare:

```
Type    Name    Content                 Proxy Status    TTL
A       @       YOUR_SERVER_IP          Proxied         Auto
A       www     YOUR_SERVER_IP          Proxied         Auto
CNAME   api     YOUR_API_ENDPOINT       Proxied         Auto
```

**Important**: Make sure "Proxy Status" is set to "Proxied" (orange cloud) to enable Cloudflare security features.

## 🛡️ Security Configuration

### 1. SSL/TLS Settings

**Recommended Settings:**

- **SSL/TLS encryption mode**: Full (strict)
- **Always Use HTTPS**: ON
- **Automatic HTTPS Rewrites**: ON
- **Minimum TLS Version**: TLS 1.2
- **Opportunistic Encryption**: ON
- **TLS 1.3**: ON

**To Configure:**

1. Go to SSL/TLS → Overview
2. Set encryption mode to "Full (strict)"
3. Go to SSL/TLS → Edge Certificates
4. Enable all recommended settings above

### 2. Firewall Rules (WAF)

**Create Custom Rules:**

```javascript
// Block suspicious user agents
(http.user_agent contains "bot" and not cf.client.bot) or
(http.user_agent contains "crawler" and not cf.verified_bot)

// Block requests from high-risk countries (optional)
ip.geoip.country in {"CN" "RU" "KP"}

// Rate limit login attempts
(http.request.uri.path eq "/api/auth/login" and
 http.request.method eq "POST" and
 rate(5m) > 5)

// Block SQL injection attempts
(http.request.uri.query contains "union select" or
 http.request.uri.query contains "drop table" or
 http.request.body.raw contains "' or '1'='1")

// Block XSS attempts
(http.request.uri.query contains "<script" or
 http.request.body.raw contains "<script")
```

**To Configure:**

1. Go to Security → WAF
2. Click "Create rule"
3. Add the rules above
4. Set action to "Block" or "Challenge"

### 3. Rate Limiting

**Recommended Rate Limits:**

```yaml
# API Endpoints
/api/auth/login:
  - 5 requests per minute per IP
  - Action: Block for 1 hour

/api/auth/signup:
  - 3 requests per hour per IP
  - Action: Block for 24 hours

/api/*:
  - 100 requests per minute per IP
  - Action: Challenge

# Static Assets
/assets/*:
  - 1000 requests per minute per IP
  - Action: None (allow)
```

**To Configure:**

1. Go to Security → WAF → Rate limiting rules
2. Click "Create rule"
3. Configure as shown above

### 4. Bot Protection

**Enable Bot Fight Mode:**

1. Go to Security → Bots
2. Enable "Bot Fight Mode" (Free) or "Super Bot Fight Mode" (Paid)
3. Configure settings:
   - **Definitely automated**: Block
   - **Likely automated**: Challenge
   - **Verified bots**: Allow (Google, Bing, etc.)

### 5. Security Headers

Add these security headers via Page Rules or Transform Rules:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://*.supabase.co wss://*.supabase.co
```

**To Configure:**

1. Go to Rules → Transform Rules → Modify Response Header
2. Click "Create rule"
3. Add each header above

## 🔐 Cloudflare Turnstile Integration

Cloudflare Turnstile is a privacy-friendly CAPTCHA alternative. Here's how to integrate it:

### 1. Get Turnstile Keys

1. Go to Turnstile in Cloudflare Dashboard
2. Click "Add Site"
3. Enter your domain
4. Choose "Managed" mode
5. Copy your **Site Key** and **Secret Key**

### 2. Install Turnstile Package

```bash
npm install @marsidev/react-turnstile
```

### 3. Add Environment Variables

Add to `.env`:

```env
VITE_CLOUDFLARE_TURNSTILE_SITE_KEY=your_site_key_here
CLOUDFLARE_TURNSTILE_SECRET_KEY=your_secret_key_here
```

### 4. Implementation Code

See `src/components/TurnstileWidget.tsx` for the implementation.

## 📊 Monitoring & Analytics

### Security Events

1. Go to Security → Events
2. Monitor:
   - Blocked requests
   - Challenged requests
   - Rate limited requests
   - Bot traffic

### Analytics

1. Go to Analytics → Security
2. Review:
   - Threat types
   - Top countries
   - Top IPs
   - Attack patterns

### Alerts

Set up alerts for security events:

1. Go to Notifications
2. Click "Add"
3. Configure alerts for:
   - DDoS attacks
   - Firewall events
   - Rate limiting triggers
   - SSL/TLS errors

## 🔧 Advanced Configuration

### 1. Page Rules

Create page rules for specific paths:

```yaml
# API Protection
Pattern: api.sungat.com/*
Settings:
  - Security Level: High
  - Cache Level: Bypass
  - Disable Apps
  - Disable Performance

# Static Assets
Pattern: sungat.com/assets/*
Settings:
  - Security Level: Medium
  - Cache Level: Standard
  - Browser Cache TTL: 1 month

# Admin Panel
Pattern: sungat.com/admin/*
Settings:
  - Security Level: I'm Under Attack
  - Always Use HTTPS: ON
  - IP Geolocation: Allow only specific countries
```

### 2. Access Control (Cloudflare Access)

For admin panels and sensitive areas:

1. Go to Zero Trust → Access → Applications
2. Click "Add an application"
3. Configure:
   - **Application domain**: admin.sungat.com
   - **Session duration**: 24 hours
   - **Identity providers**: Google, Email OTP
   - **Access policies**: Email domain (@sungat.com)

### 3. Workers for Custom Security Logic

Create a Cloudflare Worker for advanced security:

```javascript
// See cloudflare-worker.js for implementation
```

## 🚨 Incident Response

### If Under Attack

1. **Enable "I'm Under Attack" Mode**

   - Go to Overview
   - Click "I'm Under Attack"
   - This shows a challenge page to all visitors

2. **Review Security Events**

   - Identify attack patterns
   - Create custom firewall rules

3. **Adjust Rate Limits**
   - Temporarily lower thresholds
   - Block suspicious IPs/countries

### Recovery Steps

1. Monitor traffic normalization
2. Gradually relax security settings
3. Review logs for false positives
4. Update firewall rules based on learnings

## 📋 Checklist

- [ ] Domain added to Cloudflare
- [ ] Nameservers updated
- [ ] DNS records configured with proxy enabled
- [ ] SSL/TLS set to "Full (strict)"
- [ ] Always Use HTTPS enabled
- [ ] Firewall rules created
- [ ] Rate limiting configured
- [ ] Bot protection enabled
- [ ] Security headers added
- [ ] Turnstile integrated (optional)
- [ ] Page rules configured
- [ ] Monitoring and alerts set up
- [ ] Team members notified of changes

## 🔗 Useful Resources

- [Cloudflare Dashboard](https://dash.cloudflare.com)
- [Cloudflare Docs](https://developers.cloudflare.com)
- [Turnstile Docs](https://developers.cloudflare.com/turnstile)
- [WAF Documentation](https://developers.cloudflare.com/waf)
- [Security Best Practices](https://developers.cloudflare.com/fundamentals/basic-tasks/protect-your-origin-server/)

## 💡 Best Practices

1. **Start with Free Plan**: Test features before upgrading
2. **Monitor False Positives**: Regularly check blocked legitimate traffic
3. **Whitelist Known IPs**: Add your office/home IPs to allow lists
4. **Use Cloudflare Analytics**: Make data-driven security decisions
5. **Keep Rules Updated**: Regularly review and update firewall rules
6. **Enable Email Alerts**: Stay informed of security events
7. **Test Before Production**: Use staging environment to test rules
8. **Document Changes**: Keep track of all security configurations

## 🆘 Support

If you encounter issues:

1. Check Cloudflare Status: https://www.cloudflarestatus.com
2. Community Forum: https://community.cloudflare.com
3. Support Portal: https://dash.cloudflare.com/?to=/:account/support
4. Emergency: Use "I'm Under Attack" mode immediately

## 📝 Notes

- Free plan includes basic DDoS protection and SSL
- Pro plan ($20/month) adds WAF and advanced DDoS
- Business plan ($200/month) adds custom SSL and priority support
- Enterprise plan (custom pricing) adds advanced bot management

## 🎯 Next Steps

1. Complete the checklist above
2. Implement Turnstile on login/signup forms
3. Set up monitoring and alerts
4. Train team on incident response
5. Schedule regular security audits
