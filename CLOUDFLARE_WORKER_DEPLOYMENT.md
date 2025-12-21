# Cloudflare Worker Deployment Guide

## Prerequisites

- Cloudflare account with your domain added
- Node.js and npm installed
- Wrangler CLI installed

## Step 1: Install Wrangler CLI

```bash
npm install -g wrangler
```

## Step 2: Authenticate with Cloudflare

```bash
wrangler login
```

This will open a browser window for you to authenticate.

## Step 3: Create wrangler.toml Configuration

Create a `wrangler.toml` file in your project root:

```toml
name = "sungat-security-worker"
main = "cloudflare-worker.ts"
compatibility_date = "2024-01-01"

# KV Namespaces for rate limiting and logging
[[kv_namespaces]]
binding = "RATE_LIMIT_KV"
id = "YOUR_KV_NAMESPACE_ID_1"

[[kv_namespaces]]
binding = "SECURITY_LOGS_KV"
id = "YOUR_KV_NAMESPACE_ID_2"

# Routes - Update with your actual domain
routes = [
  { pattern = "sungat.com/*", zone_name = "sungat.com" },
  { pattern = "www.sungat.com/*", zone_name = "sungat.com" },
  { pattern = "api.sungat.com/*", zone_name = "sungat.com" }
]

# Environment variables (optional)
[vars]
ENVIRONMENT = "production"

# Secrets (use wrangler secret put)
# TURNSTILE_SECRET_KEY = "your-secret-key"
```

## Step 4: Create KV Namespaces

```bash
# Create KV namespace for rate limiting
wrangler kv:namespace create "RATE_LIMIT_KV"

# Create KV namespace for security logs
wrangler kv:namespace create "SECURITY_LOGS_KV"
```

Copy the namespace IDs from the output and update your `wrangler.toml` file.

## Step 5: Add Secrets (if needed)

```bash
# Add Turnstile secret key
wrangler secret put TURNSTILE_SECRET_KEY
# Enter your secret when prompted
```

## Step 6: Test Locally

```bash
wrangler dev
```

This will start a local development server. Test your worker with:

```bash
curl http://localhost:8787/api/test
```

## Step 7: Deploy to Cloudflare

```bash
wrangler deploy
```

## Step 8: Verify Deployment

1. Go to Cloudflare Dashboard → Workers & Pages
2. Find your worker "sungat-security-worker"
3. Check the routes are configured correctly
4. Test with your actual domain

## Step 9: Monitor and Debug

### View Logs

```bash
wrangler tail
```

### Check Analytics

1. Go to Cloudflare Dashboard
2. Navigate to Workers & Pages → Your Worker
3. Click on "Metrics" tab

### Debug Issues

```bash
# View recent logs
wrangler tail --format pretty

# View specific request
wrangler tail --format json | grep "error"
```

## Configuration Options

### Update Routes

Edit `wrangler.toml` and redeploy:

```toml
routes = [
  { pattern = "sungat.com/api/*", zone_name = "sungat.com" },
  { pattern = "sungat.com/admin/*", zone_name = "sungat.com" }
]
```

### Update Rate Limits

Edit `cloudflare-worker.ts`:

```typescript
const CONFIG = {
  RATE_LIMIT: {
    "/api/auth/login": 10, // Increase from 5 to 10
    "/api/auth/signup": 5, // Increase from 3 to 5
    "/api/*": 200, // Increase from 100 to 200
  },
};
```

Then redeploy:

```bash
wrangler deploy
```

### Add Custom Rules

Edit `cloudflare-worker.ts` and add your custom validation logic:

```typescript
// Example: Block specific IP ranges
function isBlockedIP(ip: string): boolean {
  const blockedRanges = ["192.168.1.0/24", "10.0.0.0/8"];

  // Add your IP blocking logic here
  return false;
}
```

## Rollback

If you need to rollback to a previous version:

```bash
# List deployments
wrangler deployments list

# Rollback to specific deployment
wrangler rollback --message "Rolling back due to issue"
```

## Best Practices

1. **Test Locally First**: Always test with `wrangler dev` before deploying
2. **Use Staging**: Create a separate worker for staging
3. **Monitor Logs**: Regularly check logs for errors
4. **Set Alerts**: Configure alerts in Cloudflare Dashboard
5. **Version Control**: Keep your worker code in Git
6. **Document Changes**: Add comments when modifying security rules

## Troubleshooting

### Worker Not Executing

- Check routes are configured correctly
- Ensure domain is proxied through Cloudflare (orange cloud)
- Verify worker is deployed successfully

### Rate Limiting Not Working

- Check KV namespace is created and bound correctly
- Verify namespace IDs in `wrangler.toml`
- Check KV storage in Cloudflare Dashboard

### High Latency

- Optimize worker code
- Reduce KV operations
- Use caching where possible
- Consider upgrading to paid plan for better performance

### CORS Issues

- Update `ALLOWED_ORIGINS` in worker code
- Ensure preflight requests are handled correctly
- Check browser console for specific CORS errors

## Advanced Configuration

### Custom Domain for Worker

```bash
# Add custom domain
wrangler route add "api.sungat.com/*" sungat-security-worker
```

### Environment-Specific Configuration

Create separate `wrangler.toml` files:

- `wrangler.toml` (production)
- `wrangler.dev.toml` (development)
- `wrangler.staging.toml` (staging)

Deploy to specific environment:

```bash
wrangler deploy --config wrangler.staging.toml
```

### Scheduled Tasks

Add cron triggers to clean up old logs:

```toml
[triggers]
crons = ["0 0 * * *"]  # Run daily at midnight
```

Add handler in worker:

```typescript
export default {
  async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
    // Clean up old security logs
    // Implementation here
  },
};
```

## Monitoring and Alerts

### Set Up Alerts

1. Go to Cloudflare Dashboard → Notifications
2. Create alerts for:
   - Worker errors exceeding threshold
   - High CPU usage
   - Request failures
   - Rate limit triggers

### Analytics Integration

Export logs to external analytics:

```typescript
// In your worker
async function logToExternal(event: any) {
  await fetch("https://your-analytics-endpoint.com/log", {
    method: "POST",
    body: JSON.stringify(event),
  });
}
```

## Cost Optimization

- Free tier: 100,000 requests/day
- Paid tier: $5/month for 10M requests
- KV operations: First 1M reads free, then $0.50/M

### Reduce Costs

1. Cache responses when possible
2. Minimize KV operations
3. Use batch operations
4. Implement request deduplication

## Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Wrangler CLI Docs](https://developers.cloudflare.com/workers/wrangler/)
- [Community Forum](https://community.cloudflare.com/c/developers/workers/)
- [Discord](https://discord.gg/cloudflaredev)
