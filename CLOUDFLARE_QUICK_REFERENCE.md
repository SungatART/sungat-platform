# Cloudflare Security Quick Reference

## 🎯 Quick Setup Checklist

### Essential (Free Plan)

- [ ] Domain added to Cloudflare
- [ ] DNS records proxied (orange cloud)
- [ ] SSL/TLS set to "Full (strict)"
- [ ] Always Use HTTPS enabled
- [ ] Bot Fight Mode enabled
- [ ] Basic firewall rules configured

### Recommended (All Plans)

- [ ] Rate limiting rules created
- [ ] Security headers configured
- [ ] Page rules optimized
- [ ] Monitoring alerts set up
- [ ] Turnstile integrated on forms

### Advanced (Pro/Business)

- [ ] WAF custom rules deployed
- [ ] Cloudflare Worker deployed
- [ ] Access control configured
- [ ] Advanced bot protection enabled
- [ ] Custom SSL certificate uploaded

## 🛡️ Security Features by Plan

### Free Plan

✅ DDoS Protection (Unmetered)
✅ SSL/TLS Encryption
✅ Bot Fight Mode
✅ 5 Firewall Rules
✅ 3 Page Rules
✅ Turnstile (Unlimited)
✅ Basic Analytics

### Pro Plan ($20/month)

✅ Everything in Free
✅ WAF (Web Application Firewall)
✅ 20 Firewall Rules
✅ 20 Page Rules
✅ Advanced DDoS Protection
✅ Image Optimization
✅ Mobile Optimization

### Business Plan ($200/month)

✅ Everything in Pro
✅ 100 Firewall Rules
✅ 50 Page Rules
✅ Custom SSL
✅ Advanced Bot Management
✅ 100% Uptime SLA
✅ Priority Support

## 🔥 Common Firewall Rules

### Block Bad Bots

```
(http.user_agent contains "bot" and not cf.client.bot)
```

**Action**: Block

### Rate Limit Login

```
(http.request.uri.path eq "/api/auth/login" and rate(5m) > 5)
```

**Action**: Block for 1 hour

### Block SQL Injection

```
(http.request.uri.query contains "union select" or
 http.request.uri.query contains "drop table")
```

**Action**: Block

### Block XSS Attempts

```
(http.request.uri.query contains "<script" or
 http.request.body.raw contains "<script")
```

**Action**: Block

### Geographic Blocking

```
ip.geoip.country in {"CN" "RU" "KP"}
```

**Action**: Challenge or Block

### Allow Only Specific Countries

```
not ip.geoip.country in {"US" "CA" "GB" "PK"}
```

**Action**: Block

## 🚀 Performance Optimization

### Caching Rules

```yaml
# Static Assets
Pattern: *.css, *.js, *.jpg, *.png
Cache Level: Standard
Edge TTL: 1 month
Browser TTL: 1 month

# API Responses
Pattern: /api/*
Cache Level: Bypass

# HTML Pages
Pattern: *.html
Cache Level: Standard
Edge TTL: 2 hours
Browser TTL: 1 hour
```

### Page Rules Priority

1. Admin panel (highest security)
2. API endpoints (bypass cache)
3. Static assets (aggressive cache)
4. Default (standard settings)

## 🔐 Security Headers

### Essential Headers

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
```

### Recommended Headers

```http
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
Content-Security-Policy: default-src 'self'
```

## 📊 Monitoring Metrics

### Key Metrics to Track

- **Requests**: Total requests per day
- **Bandwidth**: Data transferred
- **Threats**: Blocked requests
- **Cache Ratio**: % of cached requests
- **Response Time**: Average latency
- **Error Rate**: 4xx and 5xx errors

### Alert Thresholds

- Requests > 10,000/min → Possible DDoS
- Error rate > 5% → Application issue
- Cache ratio < 50% → Optimization needed
- Threats > 100/min → Active attack

## 🎯 Turnstile Integration

### Client-Side

```tsx
<TurnstileWidget
  siteKey="YOUR_SITE_KEY"
  onVerify={(token) => setToken(token)}
  theme="light"
/>
```

### Server-Side

```typescript
const isValid = await verifyTurnstileToken(token, secretKey, userIP);
```

## 🔧 Common Commands

### Wrangler CLI

```bash
# Login
wrangler login

# Deploy worker
wrangler deploy

# View logs
wrangler tail

# Create KV namespace
wrangler kv:namespace create "MY_KV"

# Add secret
wrangler secret put MY_SECRET
```

### API Examples

```bash
# Purge cache
curl -X POST "https://api.cloudflare.com/client/v4/zones/{zone_id}/purge_cache" \
  -H "Authorization: Bearer {api_token}" \
  -H "Content-Type: application/json" \
  --data '{"purge_everything":true}'

# Get firewall rules
curl -X GET "https://api.cloudflare.com/client/v4/zones/{zone_id}/firewall/rules" \
  -H "Authorization: Bearer {api_token}"
```

## 🚨 Incident Response

### Under Attack Mode

1. Dashboard → Overview
2. Click "I'm Under Attack"
3. All visitors see challenge page
4. Monitor in real-time

### Quick Mitigation

1. **Enable I'm Under Attack**: Immediate protection
2. **Block Country**: If attack from specific region
3. **Add Firewall Rule**: Block attack pattern
4. **Increase Rate Limits**: Temporarily stricter
5. **Contact Support**: For large attacks

## 📱 Mobile App Protection

### API Security

```yaml
# Protect mobile API endpoints
Pattern: /api/mobile/*
Security Level: High
Rate Limit: 100 req/min per IP
Bot Protection: Challenge
```

### App-Specific Headers

```http
X-App-Version: 1.0.0
X-Platform: iOS/Android
X-Device-ID: unique-device-id
```

## 💡 Best Practices

### DO ✅

- Start with Free plan, upgrade as needed
- Monitor analytics daily
- Test rules in staging first
- Document all changes
- Set up email alerts
- Whitelist your IPs
- Use Turnstile on forms
- Enable HTTPS everywhere

### DON'T ❌

- Block legitimate bots (Google, etc.)
- Set rate limits too low
- Ignore false positives
- Deploy without testing
- Forget to monitor logs
- Use weak firewall rules
- Expose sensitive endpoints
- Disable security for convenience

## 🔗 Quick Links

- [Dashboard](https://dash.cloudflare.com)
- [Analytics](https://dash.cloudflare.com/?to=/:account/:zone/analytics)
- [Firewall](https://dash.cloudflare.com/?to=/:account/:zone/security/waf)
- [Workers](https://dash.cloudflare.com/?to=/:account/workers)
- [Turnstile](https://dash.cloudflare.com/?to=/:account/turnstile)
- [Docs](https://developers.cloudflare.com)
- [Status](https://www.cloudflarestatus.com)
- [Community](https://community.cloudflare.com)

## 📞 Support Contacts

- **Free Plan**: Community Forum
- **Pro Plan**: Email Support (48h)
- **Business Plan**: Email + Chat (24h)
- **Enterprise**: Dedicated Account Team

## 🎓 Learning Resources

- [Cloudflare Learning Center](https://www.cloudflare.com/learning/)
- [Workers Tutorials](https://developers.cloudflare.com/workers/tutorials/)
- [Security Best Practices](https://developers.cloudflare.com/fundamentals/basic-tasks/protect-your-origin-server/)
- [Video Tutorials](https://www.youtube.com/cloudflare)

---

**Last Updated**: December 2024
**Version**: 1.0
**Maintained by**: Sungat Platform Team
